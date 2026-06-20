import type { ReactNode } from 'react';
import Button from './Button';

interface ModalFooterProps {
  onCancel: () => void;
  onConfirm: () => void;
  cancelLabel?: string;
  confirmLabel?: ReactNode;
  confirmIcon?: 'plus' | 'save' | 'check' | 'none';
}

export default function ModalFooter({
  onCancel,
  onConfirm,
  cancelLabel = 'Cancel',
  confirmLabel = 'Save',
  confirmIcon = 'check',
}: ModalFooterProps) {
  return (
    <div className="modal-actions">
      <Button variant="secondary" onClick={onCancel}>
        {cancelLabel}
      </Button>
      <Button icon={confirmIcon} onClick={onConfirm}>
        {confirmLabel}
      </Button>
    </div>
  );
}
