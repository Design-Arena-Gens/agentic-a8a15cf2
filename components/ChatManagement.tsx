'use client';

import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { MessageSquare, Send, AlertTriangle, Trash2, User } from 'lucide-react';
import { sampleChatMessages } from '@/lib/data';
import { formatDateTime } from '@/lib/utils';

export default function ChatManagement() {
  const { user, hasRole } = useAuth();
  const [messages, setMessages] = useState(sampleChatMessages);
  const [newMessage, setNewMessage] = useState('');

  const isAdmin = hasRole(['admin']);

  const handleSendMessage = () => {
    if (!newMessage.trim() || !user) return;

    const message = {
      id: `chat-${Date.now()}`,
      userId: user.id,
      username: user.username,
      message: newMessage,
      isModerated: false,
      createdAt: new Date(),
    };

    setMessages([...messages, message]);
    setNewMessage('');
  };

  const handleModerateMessage = (messageId: string) => {
    setMessages(messages.map(msg =>
      msg.id === messageId ? { ...msg, isModerated: true } : msg
    ));
  };

  const handleDeleteMessage = (messageId: string) => {
    if (confirm('Are you sure you want to delete this message?')) {
      setMessages(messages.filter(msg => msg.id !== messageId));
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">Public Chat</h2>
          <p className="text-gray-500 mt-1">Community chat with moderation tools</p>
        </div>
        <MessageSquare className="h-8 w-8 text-gray-400" aria-hidden="true" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card className="h-[600px] flex flex-col">
            <CardHeader>
              <CardTitle>Chat Messages</CardTitle>
              <CardDescription>
                Public chat for all users
              </CardDescription>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col">
              <div className="flex-1 overflow-y-auto space-y-4 mb-4 p-4 bg-gray-50 rounded-lg">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`p-4 rounded-lg ${
                      message.userId === user?.id
                        ? 'bg-[#4CAF50] text-white ml-auto max-w-[80%]'
                        : 'bg-white border border-gray-200 mr-auto max-w-[80%]'
                    } ${message.isModerated ? 'opacity-50' : ''}`}
                  >
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <div className="flex items-center gap-2">
                        <User className="h-4 w-4" aria-hidden="true" />
                        <span className="font-semibold text-sm">{message.username}</span>
                      </div>
                      <span className="text-xs opacity-75">
                        {formatDateTime(message.createdAt)}
                      </span>
                    </div>
                    <p className="text-sm">{message.message}</p>
                    {message.isModerated && (
                      <Badge variant="destructive" className="mt-2">
                        Moderated
                      </Badge>
                    )}
                    {isAdmin && message.userId !== user?.id && (
                      <div className="flex gap-2 mt-3">
                        {!message.isModerated && (
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleModerateMessage(message.id)}
                            className="text-xs"
                          >
                            <AlertTriangle className="h-3 w-3 mr-1" aria-hidden="true" />
                            Moderate
                          </Button>
                        )}
                        <Button
                          variant="destructive"
                          size="sm"
                          onClick={() => handleDeleteMessage(message.id)}
                          className="text-xs"
                        >
                          <Trash2 className="h-3 w-3 mr-1" aria-hidden="true" />
                          Delete
                        </Button>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              <div className="flex gap-2">
                <Textarea
                  placeholder="Type your message..."
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      handleSendMessage();
                    }
                  }}
                  className="resize-none"
                  rows={2}
                  aria-label="Chat message"
                />
                <Button
                  onClick={handleSendMessage}
                  disabled={!newMessage.trim()}
                  className="self-end"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Chat Statistics</CardTitle>
              <CardDescription>Overview of chat activity</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-4 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-500">Total Messages</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{messages.length}</p>
              </div>
              <div className="p-4 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-500">Moderated Messages</p>
                <p className="text-2xl font-bold text-red-600 mt-1">
                  {messages.filter(m => m.isModerated).length}
                </p>
              </div>
              <div className="p-4 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-500">Active Users</p>
                <p className="text-2xl font-bold text-green-600 mt-1">
                  {new Set(messages.map(m => m.userId)).size}
                </p>
              </div>
            </CardContent>
          </Card>

          {isAdmin && (
            <Card>
              <CardHeader>
                <CardTitle>Moderation Tools</CardTitle>
                <CardDescription>Admin controls for chat management</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="p-3 bg-yellow-50 rounded-lg">
                  <div className="flex items-start gap-2">
                    <AlertTriangle className="h-5 w-5 text-yellow-600 mt-0.5" aria-hidden="true" />
                    <div>
                      <h3 className="font-semibold text-yellow-900 text-sm">Moderation Guidelines</h3>
                      <ul className="text-xs text-yellow-700 mt-2 space-y-1 list-disc list-inside">
                        <li>Review messages for inappropriate content</li>
                        <li>Moderate spam or offensive messages</li>
                        <li>Delete messages that violate community guidelines</li>
                        <li>Monitor chat activity regularly</li>
                      </ul>
                    </div>
                  </div>
                </div>
                <Button variant="outline" className="w-full" size="sm">
                  View Moderation Log
                </Button>
                <Button variant="outline" className="w-full" size="sm">
                  Export Chat History
                </Button>
              </CardContent>
            </Card>
          )}

          <Card>
            <CardHeader>
              <CardTitle>Chat Rules</CardTitle>
              <CardDescription>Community guidelines</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="text-sm text-gray-600 space-y-2 list-disc list-inside">
                <li>Be respectful to all users</li>
                <li>No spam or promotional content</li>
                <li>No offensive or abusive language</li>
                <li>Stay on topic</li>
                <li>Report inappropriate messages</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
