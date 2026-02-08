import React from 'react';
import { Heart } from 'lucide-react';

// Full page loading spinner
export const FullPageLoader = ({ message = "Loading..." }) => {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex flex-col items-center justify-center">
      <div className="relative">
        <div className="w-16 h-16 border-4 border-emerald-200 dark:border-emerald-800 rounded-full animate-spin border-t-emerald-600"></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <Heart size={24} className="text-emerald-600" fill="currentColor" />
        </div>
      </div>
      <p className="mt-4 text-slate-500 font-medium">{message}</p>
    </div>
  );
};

// Inline loading spinner
export const InlineLoader = ({ size = 'md' }) => {
  const sizeClasses = {
    sm: 'w-4 h-4 border-2',
    md: 'w-8 h-8 border-2',
    lg: 'w-12 h-12 border-3'
  };

  return (
    <div className={`${sizeClasses[size]} border-emerald-200 rounded-full animate-spin border-t-emerald-600`}></div>
  );
};

// Skeleton loader for cards
export const CardSkeleton = () => {
  return (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm animate-pulse">
      <div className="flex items-center space-x-3 mb-3">
        <div className="w-12 h-12 bg-slate-200 dark:bg-slate-700 rounded-xl"></div>
        <div className="space-y-2">
          <div className="h-4 w-24 bg-slate-200 dark:bg-slate-700 rounded"></div>
          <div className="h-3 w-16 bg-slate-200 dark:bg-slate-700 rounded"></div>
        </div>
      </div>
      <div className="h-3 w-full bg-slate-200 rounded mb-4"></div>
      <div className="h-10 w-full bg-slate-200 rounded-xl"></div>
    </div>
  );
};

// Skeleton loader for messages
export const MessageSkeleton = ({ isRight = false }) => {
  return (
    <div className={`flex ${isRight ? 'justify-end' : 'justify-start'} animate-pulse`}>
      <div className={`max-w-[75%] p-4 rounded-2xl ${isRight ? 'bg-emerald-100' : 'bg-slate-100'}`}>
        <div className="h-4 w-48 bg-slate-200 rounded mb-2"></div>
        <div className="h-4 w-32 bg-slate-200 rounded"></div>
      </div>
    </div>
  );
};

// Button loading state
export const LoadingButton = ({ loading, children, className, ...props }) => {
  return (
    <button 
      className={`${className} ${loading ? 'opacity-70 cursor-not-allowed' : ''}`}
      disabled={loading}
      {...props}
    >
      {loading ? (
        <div className="flex items-center justify-center space-x-2">
          <InlineLoader size="sm" />
          <span>Loading...</span>
        </div>
      ) : (
        children
      )}
    </button>
  );
};

// Empty state component
export const EmptyState = ({ icon: Icon, title, description, action }) => {
  return (
    <div className="text-center py-12">
      {Icon && (
        <div className="bg-slate-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
          <Icon size={32} className="text-slate-400" />
        </div>
      )}
      <h3 className="text-lg font-bold text-slate-700 mb-2">{title}</h3>
      <p className="text-slate-500 mb-6 max-w-sm mx-auto">{description}</p>
      {action}
    </div>
  );
};

export default {
  FullPageLoader,
  InlineLoader,
  CardSkeleton,
  MessageSkeleton,
  LoadingButton,
  EmptyState
};
