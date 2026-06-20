function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export function formatChatContent(content: string): string {
  let html = escapeHtml(content);

  html = html.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  html = html.replace(/^• (.+)$/gm, '<li>$1</li>');
  html = html.replace(/(<li>.*<\/li>\n?)+/g, (match) => `<ul class="chat-list">${match}</ul>`);
  html = html.replace(/^(#{1,3}) (.+)$/gm, '<strong class="chat-heading">$2</strong>');
  html = html.replace(/\n\n/g, '</p><p class="chat-para">');
  html = html.replace(/\n/g, '<br/>');
  html = `<p class="chat-para">${html}</p>`;

  return html;
}

export function formatTime(ts: number): string {
  return new Date(ts).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}
