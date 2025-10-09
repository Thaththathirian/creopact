import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Campaign } from '../../stores/campaign';
import { X, Send, MessageCircle, User, Calendar } from 'lucide-react';
import { toast } from 'react-hot-toast';

interface Comment {
  id: string;
  author: string;
  authorType: 'creator' | 'brand' | 'campaign_manager';
  content: string;
  timestamp: string;
  stepId: string;
}

interface CommentModalProps {
  campaign: Campaign | null;
  isOpen: boolean;
  onClose: () => void;
}

const CommentModal = ({ campaign, isOpen, onClose }: CommentModalProps) => {
  const navigate = useNavigate();
  const [newComment, setNewComment] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [comments, setComments] = useState<Comment[]>([
    {
      id: '1',
      author: 'Demo Creator',
      authorType: 'creator',
      content: 'I have a question about the script - should I emphasize the morning or evening routine more?',
      timestamp: '2025-04-20T10:30:00Z',
      stepId: 'script_confirmation'
    },
    {
      id: '2',
      author: 'Sarah Johnson (CM)',
      authorType: 'campaign_manager',
      content: 'Great question! Please focus more on the morning routine as that\'s when most users apply the serum. The evening routine can be mentioned briefly.',
      timestamp: '2025-04-20T11:15:00Z',
      stepId: 'script_confirmation'
    },
    {
      id: '3',
      author: 'Eco Beauty Team',
      authorType: 'brand',
      content: 'Also, please make sure to show the product packaging clearly for at least 3 seconds.',
      timestamp: '2025-04-20T14:20:00Z',
      stepId: 'script_confirmation'
    }
  ]);

  const getAuthorIcon = (authorType: string) => {
    switch (authorType) {
      case 'brand':
        return <User size={16} className="text-blue-600" />;
      case 'campaign_manager':
        return <MessageCircle size={16} className="text-green-600" />;
      default:
        return <User size={16} className="text-gray-600" />;
    }
  };

  const getAuthorBadge = (authorType: string) => {
    switch (authorType) {
      case 'brand':
        return 'bg-blue-100 text-blue-800';
      case 'campaign_manager':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const handleSubmitComment = async () => {
    if (!newComment.trim()) {
      toast.error('Please enter a comment');
      return;
    }

    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));

    const comment: Comment = {
      id: Date.now().toString(),
      author: 'Demo Creator',
      authorType: 'creator',
      content: newComment,
      timestamp: new Date().toISOString(),
      stepId: 'script_confirmation'
    };

    setComments(prev => [...prev, comment]);
    setNewComment('');
    setIsSubmitting(false);
    toast.success('Comment added successfully');
  };

  if (!isOpen || !campaign) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-2xl w-full max-h-[80vh] overflow-hidden">
        {/* Modal Header */}
        <div className="flex items-center justify-between p-6 border-b">
          <div>
            <h1 className="text-xl font-bold flex items-center gap-2">
              <MessageCircle size={24} className="text-primary" />
              Campaign Comments
            </h1>
            <p className="text-sm text-muted-foreground">{campaign.campaignName} - {campaign.brandName}</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-muted rounded-full transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Comments Content */}
        <div className="p-6 overflow-y-auto max-h-[calc(80vh-140px)]">
          <div className="space-y-4">
            {comments.map((comment) => (
              <div key={comment.id} className="p-4 bg-muted/30 rounded-lg">
                <div className="flex items-start gap-3">
                  {getAuthorIcon(comment.authorType)}
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-sm font-medium">{comment.author}</span>
                      <span className={`text-xs px-2 py-0.5 rounded-full ${getAuthorBadge(comment.authorType)}`}>
                        {comment.authorType === 'campaign_manager' ? 'CM' : 
                         comment.authorType === 'brand' ? 'Brand' : 'Creator'}
                      </span>
                      <span className="text-xs text-muted-foreground flex items-center gap-1">
                        <Calendar size={12} />
                        {new Date(comment.timestamp).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed">{comment.content}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Comment Input */}
          <div className="mt-6 p-4 bg-white rounded-lg border border-primary/20">
            <h4 className="font-medium mb-3">Add a Comment</h4>
            <textarea
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder="Ask questions about the campaign, script, or any clarifications needed..."
              className="w-full p-3 border rounded-md text-sm resize-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
              rows={4}
            />
            <div className="flex justify-end gap-2 mt-3">
              <button
                onClick={onClose}
                className="btn btn-outline text-sm"
              >
                Cancel
              </button>
              <button
                onClick={handleSubmitComment}
                disabled={!newComment.trim() || isSubmitting}
                className="btn btn-primary text-sm flex items-center gap-2"
              >
                {isSubmitting ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                    Submitting...
                  </>
                ) : (
                  <>
                    <Send size={16} />
                    Submit Comment
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t bg-muted/20">
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <span>Comments are visible to you, the brand, and your campaign manager</span>
            <button 
              onClick={() => {
                onClose();
                navigate(`/creator/campaigns/timeline/${campaign?.id}`);
              }}
              className="text-primary hover:underline"
            >
              View Full Timeline →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CommentModal;
