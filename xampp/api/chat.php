<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    echo json_encode(['success' => false, 'error' => 'POST required']);
    exit;
}

$input = json_decode(file_get_contents('php://input'), true);
$message = trim($input['message'] ?? '');
$test = $input['test'] ?? false;

if ($test || $message === 'ping') {
    echo json_encode([
        'success' => true,
        'answer' => 'Relief AI PHP API is online and ready! 🆘',
        'source' => 'general',
    ]);
    exit;
}

if ($message === '') {
    echo json_encode(['success' => false, 'error' => 'Empty message']);
    exit;
}

$wikiAnswer = searchWikipedia($message);
if ($wikiAnswer) {
    echo json_encode([
        'success' => true,
        'answer' => $wikiAnswer,
        'source' => 'wikipedia',
        'suggestions' => ['Tell me more', 'How does this relate to DRMS?', 'What is DRMS?'],
    ]);
    exit;
}

$ddgAnswer = searchDuckDuckGo($message);
if ($ddgAnswer) {
    echo json_encode([
        'success' => true,
        'answer' => $ddgAnswer,
        'source' => 'general',
    ]);
    exit;
}

$builtin = getBuiltinAnswer($message);
if ($builtin) {
    echo json_encode([
        'success' => true,
        'answer' => $builtin,
        'source' => 'general',
    ]);
    exit;
}

echo json_encode([
    'success' => true,
    'answer' => "I searched external sources but couldn't find a detailed answer for \"" . htmlspecialchars($message) . "\". Try being more specific, or ask me about **DRMS** — I have extensive built-in knowledge about our disaster relief system!",
    'source' => 'general',
]);

function searchWikipedia(string $query): ?string
{
    $searchTerm = extractSearchTerm($query);
    $url = 'https://en.wikipedia.org/api/rest_v1/page/summary/' . rawurlencode($searchTerm);

    $ctx = stream_context_create(['http' => ['timeout' => 8, 'user_agent' => 'DRMS-ReliefAI/1.0']]);
    $response = @file_get_contents($url, false, $ctx);
    if (!$response) return null;

    $data = json_decode($response, true);
    if (!isset($data['extract'])) return null;

    $title = $data['title'] ?? $searchTerm;
    $extract = $data['extract'];
    $pageUrl = $data['content_urls']['desktop']['page'] ?? '';

    $answer = "**{$title}** (via Wikipedia)\n\n{$extract}";
    if ($pageUrl) {
        $answer .= "\n\n📖 Read more: {$pageUrl}";
    }
    return $answer;
}

function searchDuckDuckGo(string $query): ?string
{
    $url = 'https://api.duckduckgo.com/?q=' . rawurlencode($query) . '&format=json&no_redirect=1&skip_disambig=1';
    $ctx = stream_context_create(['http' => ['timeout' => 6, 'user_agent' => 'DRMS-ReliefAI/1.0']]);
    $response = @file_get_contents($url, false, $ctx);
    if (!$response) return null;

    $data = json_decode($response, true);
    $abstract = $data['AbstractText'] ?? '';
    if ($abstract === '') return null;

    $source = $data['AbstractSource'] ?? 'DuckDuckGo';
    return "**{$source}**\n\n{$abstract}";
}

function extractSearchTerm(string $query): string
{
    $q = strtolower($query);
    $q = preg_replace('/^(what is|what are|who is|who are|tell me about|explain|define|how does|describe)\s+/i', '', $q);
    $q = preg_replace('/\?+$/', '', $q);
    $q = trim($q);

    $map = [
        'typhoon' => 'Typhoon',
        'earthquake' => 'Earthquake',
        'flood' => 'Flood',
        'ndrrmc' => 'National Disaster Risk Reduction and Management Council',
        'humanitarian aid' => 'Humanitarian aid',
        'evacuation' => 'Evacuation',
        'disaster preparedness' => 'Disaster preparedness',
        'philippines economy' => 'Economy of the Philippines',
        'climate change' => 'Climate change',
        'first aid' => 'First aid',
        'red cross' => 'International Red Cross and Red Crescent Movement',
        'unicef' => 'UNICEF',
        'who' => 'World Health Organization',
        'ring of fire' => 'Pacific Ring of Fire',
        'bagyo' => 'Typhoon',
        'lindol' => 'Earthquake',
        'baha' => 'Flood',
    ];

    foreach ($map as $key => $val) {
        if (strpos($q, $key) !== false) return $val;
    }

    return ucwords($q);
}

function getBuiltinAnswer(string $query): ?string
{
    $q = strtolower($query);

    $answers = [
        'disaster management' => "**Disaster Management** is the organization and management of resources and responsibilities for dealing with all humanitarian aspects of emergencies. DRMS digitizes incident tracking, evacuation, inventory, and beneficiary assistance.",
        'humanitarian logistics' => "**Humanitarian Logistics** delivers life-saving supplies during crises. DRMS tracks inventory from warehouse to beneficiary distribution with real-time stock monitoring.",
        'evacuation center' => "**Evacuation Centers** are safe shelters for people displaced by disasters. DRMS tracks capacity, occupancy, and assigned managers for each center.",
        'search and rescue' => "**Search and Rescue (SAR)** teams locate and extract people from disaster zones. DRMS assigns response teams with SAR specialization to active incidents.",
        'food security' => "**Food Security** during disasters ensures affected populations receive adequate nutrition. DRMS schedules rice, canned goods, and food pack distributions to registered beneficiaries.",
        'password security' => "**Password Security Best Practices:**\n• Use 12+ characters with mixed case, numbers, symbols\n• Never reuse passwords across systems\n• Change passwords after any suspected breach",
    ];

    foreach ($answers as $key => $answer) {
        if (strpos($q, $key) !== false) return $answer;
    }

    return null;
}
