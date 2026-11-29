
import { useEffect } from "react";
import {
  CheckCircle,
  X,
  AlertCircle,
  Info,
  ShoppingCart,
} from "lucide-react";

function Toast({ toast, onClose }) {
  useEffect(() => {
    if (!toast) return;

    const timer = setTimeout(() => {
      onClose();
    }, 3000);

    return () => clearTimeout(timer);
  }, [toast, onClose]);

  if (!toast) return null;

  const type = toast.type || "success";

  const toastStyles = {
    success: {
      icon: CheckCircle,
      iconColor: "text-green-600",
      bg: "bg-green-50",
      border: "border-green-100",
      accent: "bg-green-500",
    },
    error: {
      icon: AlertCircle,
      iconColor: "text-red-600",
      bg: "bg-red-50",
      border: "border-red-100",
      accent: "bg-red-500",
    },
    warning: {
      icon: AlertCircle,
      iconColor: "text-orange-600",
      bg: "bg-orange-50",
      border: "border-orange-100",
      accent: "bg-orange-500",
    },
    info: {
      icon: Info,
      iconColor: "text-blue-600",
      bg: "bg-blue-50",
      border: "border-blue-100",
      accent: "bg-blue-500",
    },
    cart: {
      icon: ShoppingCart,
      iconColor: "text-blue-600",
      bg: "bg-blue-50",
      border: "border-blue-100",
      accent: "bg-blue-500",
    },
  };

  const style = toastStyles[type] || toastStyles.success;
  const Icon = style.icon;

  return (
    <div className="fixed top-20 right-4 left-4 sm:left-auto z-[100] sm:w-[380px] animate-in slide-in-from-right-5 fade-in duration-300">
      <div
        className={`relative flex items-center gap-3 bg-white border ${style.border} shadow-xl rounded-2xl p-4 overflow-hidden`}
        role="status"
        aria-live="polite"
      >
        {/* Left Accent */}
        <div className={`absolute left-0 top-0 bottom-0 w-1 ${style.accent}`} />

        {/* Icon */}
        <div
          className={`w-10 h-10 rounded-xl ${style.bg} flex items-center justify-center shrink-0`}
        >
          <Icon size={20} className={style.iconColor} />
        </div>

        {/* Message */}
        <p className="text-sm font-medium text-gray-800 flex-1 leading-5">
          {toast.message}
        </p>

        {/* Close Button */}
        <button
          onClick={onClose}
          className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-400 hover:bg-gray-100 hover:text-gray-700 transition shrink-0"
          aria-label="Close notification"
        >
          <X size={17} />
        </button>
      </div>
    </div>
  );
}

export default Toast;
