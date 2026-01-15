import React from 'react';
import { Info, CheckCircle, AlertTriangle, XCircle, X } from 'lucide-react';

export type AlertType = 'info' | 'success' | 'warning' | 'error';

interface AlertProps {
  type?: AlertType;
  title?: string;
  message: string;
  onClose?: () => void;
  className?: string;
}

const iconMap = {
  info: Info,
  success: CheckCircle,
  warning: AlertTriangle,
  error: XCircle,
};

const colorMap = {
  info: {
    border: 'border-blue-300',
    bg: 'bg-blue-50',
    text: 'text-blue-700',
    icon: 'text-blue-500',
  },
  success: {
    border: 'border-green-300',
    bg: 'bg-green-50',
    text: 'text-green-700',
    icon: 'text-green-500',
  },
  warning: {
    border: 'border-yellow-300',
    bg: 'bg-yellow-50',
    text: 'text-yellow-800',
    icon: 'text-yellow-500',
  },
  error: {
    border: 'border-red-300',
    bg: 'bg-red-50',
    text: 'text-red-700',
    icon: 'text-red-500',
  },
};

const Alert: React.FC<AlertProps> = ({ type = 'info', title, message, onClose, className }) => {
  const Icon = iconMap[type];
  const colors = colorMap[type];

  return (
    <div
      className={`relative flex items-start space-x-2 rounded border p-3 text-sm ${colors.border} ${colors.bg} ${colors.text} ${className}`}
    >
      <Icon className={`mt-0.5 h-4 w-4 flex-shrink-0 ${colors.icon}`} />
      <div className="flex-1">
        {title && <div className="font-medium">{title}</div>}
        <div>{message}</div>
      </div>
      {onClose && (
        <button onClick={onClose} className="ml-2 rounded p-0.5 text-gray-400 hover:bg-gray-100 hover:text-gray-600">
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  );
};

export default Alert;
