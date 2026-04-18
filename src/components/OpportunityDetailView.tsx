import React from 'react';
import { 
  HiMapPin as MapPin, 
  HiClock as Clock, 
  HiCurrencyDollar as DollarSign, 
  HiBriefcase as Briefcase,
  HiCalendar as Calendar,
  HiTag as Tag,
  HiUser as User,
  HiDocumentText as FileText,
  HiCheckCircle as CheckCircle,
  HiInformationCircle as Info,
  HiChatBubbleLeftRight as ChatIcon,
  HiPaperAirplane as SendIcon,
  HiXMark as X
} from 'react-icons/hi2';

interface OpportunityDetailViewProps {
  opportunity: any;
  t: any;
  language: string;
  isAdmin?: boolean;
  onAddComment?: (text: string) => Promise<void>;
}

const OpportunityDetailView: React.FC<OpportunityDetailViewProps> = ({ opportunity, t, language, isAdmin = false, onAddComment }) => {
  const [newComment, setNewComment] = React.useState('');
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  const handleAddComment = async () => {
    if (!newComment.trim() || !onAddComment) return;
    setIsSubmitting(true);
    try {
      await onAddComment(newComment);
      setNewComment('');
    } finally {
      setIsSubmitting(false);
    }
  };
  const formatDateTime = (dateTime: any) => {
    if (!dateTime) return 'N/A';
    try {
      let date: Date;
      if (typeof dateTime === 'string') {
        date = new Date(dateTime);
      } else if (dateTime.toDate && typeof dateTime.toDate === 'function') {
        date = dateTime.toDate();
      } else if (dateTime.seconds) {
        date = new Date(dateTime.seconds * 1000);
      } else {
        return 'N/A';
      }

      if (isNaN(date.getTime())) return 'N/A';

      return new Intl.DateTimeFormat(language === 'ru' ? 'ru-RU' : 'en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
      }).format(date);
    } catch (e) {
      return 'N/A';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Under Review': return 'bg-blue-100 text-blue-600 border-blue-200';
      case 'Active': return 'bg-emerald-100 text-emerald-600 border-emerald-200';
      case 'Closed': return 'bg-slate-100 text-slate-600 border-slate-200';
      default: return 'bg-slate-100 text-slate-600 border-slate-200';
    }
  };

  return (
    <div className="space-y-8">
      {/* Header Info */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-slate-100 rounded-2xl flex items-center justify-center text-slate-400">
            <Briefcase className="w-6 h-6" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <h3 className="text-lg font-bold text-slate-900 truncate" title={opportunity.title}>{opportunity.title}</h3>
              <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold uppercase border shrink-0 ${getStatusColor(opportunity.status)}`}>
                {opportunity.status}
              </span>
            </div>
            <p className="text-sm text-slate-500 truncate">
              {opportunity.type} • Created on {formatDateTime(opportunity.createdAt)}
            </p>
          </div>
        </div>
      </div>

      {/* Main Details Grid */}
      {/* Rejection Reason Banner */}
      {opportunity.status === 'Rejected' && opportunity.rejectionReason && (
        <div className="px-8 py-6 bg-rose-50 border border-rose-100 rounded-[32px] flex items-start gap-6 shadow-sm mb-8">
          <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-rose-500 shadow-sm shrink-0">
            <X className="w-7 h-7" />
          </div>
          <div className="space-y-2">
            <p className="text-xs font-black text-rose-600 uppercase tracking-[0.2em]">Rejection Reason</p>
            <p className="text-base text-slate-700 font-medium leading-relaxed">
              {opportunity.rejectionReason}
            </p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          {/* Description */}
          <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
            <h4 className="text-sm font-black text-slate-600 uppercase tracking-widest flex items-center gap-2">
              <FileText className="w-4 h-4" /> Opportunity Description
            </h4>
            <div className="space-y-4">
              <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-wrap">
                {opportunity.description}
              </p>
            </div>
          </div>

          {/* Location & Timeline */}
          <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
            <h4 className="text-sm font-black text-slate-600 uppercase tracking-widest flex items-center gap-2">
              <Info className="w-4 h-4" /> Logistics & Timeline
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <p className="text-[10px] font-bold text-slate-600 uppercase tracking-widest mb-1">Location</p>
                <div className="flex items-center gap-2 font-semibold text-slate-900">
                  <MapPin className="w-4 h-4 text-brand-teal" />
                  <span>{opportunity.location || 'Remote / Global'}</span>
                </div>
              </div>
              <div>
                <p className="text-[10px] font-bold text-slate-600 uppercase tracking-widest mb-1">Timeline</p>
                <div className="flex items-center gap-2 font-semibold text-slate-900">
                  <Clock className="w-4 h-4 text-brand-teal" />
                  <span>{opportunity.timeline || 'TBD'}</span>
                </div>
              </div>
              <div>
                <p className="text-[10px] font-bold text-slate-600 uppercase tracking-widest mb-1">Budget Range</p>
                <div className="flex items-center gap-2 font-semibold text-slate-900">
                  <DollarSign className="w-4 h-4 text-brand-teal" />
                  <span>{opportunity.budget || 'To be discussed'}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Attachments */}
          {opportunity.attachments && opportunity.attachments.length > 0 && (
            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
              <h4 className="text-sm font-black text-slate-600 uppercase tracking-widest flex items-center gap-2">
                <Tag className="w-4 h-4" /> Attachments
              </h4>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {opportunity.attachments.map((file: any, idx: number) => (
                  <div key={idx} className="relative group aspect-square rounded-2xl border border-slate-100 bg-slate-50 overflow-hidden">
                    {file.type.startsWith('image/') ? (
                      <img src={file.data} alt={file.name} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center">
                        <FileText className="w-8 h-8 text-slate-400 mb-2" />
                        <span className="text-[10px] font-medium text-slate-600 truncate w-full">{file.name}</span>
                      </div>
                    )}
                    <a 
                      href={file.data} 
                      download={file.name}
                      className="absolute inset-0 flex items-center justify-center bg-slate-900/40 opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <span className="px-3 py-1.5 bg-white text-slate-900 text-[10px] font-bold rounded-lg shadow-sm">Download</span>
                    </a>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="space-y-8">
          {/* Client Info (Visible to Admin) */}
          {isAdmin && (
            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
              <h4 className="text-sm font-black text-slate-600 uppercase tracking-widest flex items-center gap-2">
                <User className="w-4 h-4" /> Client Information
              </h4>
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-slate-100 rounded-2xl flex items-center justify-center text-slate-400 font-bold">
                    {opportunity.clientName?.charAt(0) || 'C'}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-slate-900 truncate" title={opportunity.clientName || 'Unknown Client'}>{opportunity.clientName || 'Unknown Client'}</p>
                    <p className="text-xs text-slate-500 truncate" title={opportunity.clientEmail}>{opportunity.clientEmail}</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Quick Stats */}
          <div className="bg-slate-900 p-8 rounded-3xl text-white space-y-6 shadow-xl shadow-slate-900/20">
            <h4 className="text-[10px] font-black uppercase tracking-widest opacity-50">Quick Summary</h4>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs opacity-70">Type</span>
                <span className="text-xs font-bold">{opportunity.type}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs opacity-70">Status</span>
                <span className="text-xs font-bold text-brand-teal">{opportunity.status}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs opacity-70">Posted</span>
                <span className="text-xs font-bold">{formatDateTime(opportunity.createdAt)}</span>
              </div>
            </div>
          </div>

          {/* Comments Section */}
          <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
            <h4 className="text-sm font-black text-slate-600 uppercase tracking-widest flex items-center gap-2">
              <ChatIcon className="w-4 h-4" /> Comments & Discussion
            </h4>
            
            <div className="space-y-6">
              {/* Comment Input */}
              {onAddComment && (
                <div className="flex gap-4">
                  <div className="flex-1 relative">
                    <textarea 
                      value={newComment}
                      onChange={(e) => setNewComment(e.target.value)}
                      placeholder="Add a comment or question..."
                      className="w-full bg-slate-50 border border-slate-100 rounded-2xl p-4 text-sm font-medium outline-none focus:border-brand-teal/50 transition-all resize-none leading-relaxed min-h-[100px]"
                    />
                    <div className="absolute bottom-3 right-3">
                      <button 
                        onClick={handleAddComment}
                        disabled={isSubmitting || !newComment.trim()}
                        className="p-2 bg-brand-teal text-white rounded-xl hover:bg-brand-teal/90 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-brand-teal/20"
                      >
                        <SendIcon className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Comments List */}
              <div className="space-y-4">
                {opportunity.comments && opportunity.comments.length > 0 ? (
                  opportunity.comments.slice().reverse().map((comment: any, idx: number) => (
                    <div key={idx} className="flex gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-100">
                      <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-slate-400 font-bold shrink-0">
                        {comment.authorName?.charAt(0) || 'U'}
                      </div>
                      <div className="flex-1 space-y-1">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-bold text-slate-900">{comment.authorName}</span>
                            <span className={`px-1.5 py-0.5 rounded text-[8px] font-bold uppercase ${
                              comment.authorRole === 'admin' ? 'bg-brand-teal/10 text-brand-teal' : 'bg-blue-50 text-blue-600'
                            }`}>
                              {comment.authorRole}
                            </span>
                          </div>
                          <span className="text-[10px] font-medium text-slate-400">
                            {formatDateTime(comment.timestamp)}
                          </span>
                        </div>
                        <p className="text-sm text-slate-600 leading-relaxed">
                          {comment.text}
                        </p>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-8 text-slate-400 italic text-sm">
                    No comments yet.
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OpportunityDetailView;
