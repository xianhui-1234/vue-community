import http from './http';

export const fetchModerationTasks = (status) =>
  http.get('/moderation/tasks', { params: status ? { status } : undefined });
export const decideModeration = (payload) => http.patch('/moderation/tasks', payload);

export const fetchReports = (status) =>
  http.get('/reports', { params: status ? { status } : undefined });
export const decideReport = (payload) => http.patch('/reports', payload);

export const fetchPosts = () => http.get('/content/posts');
export const fetchComments = (postId) => http.get(`/content/posts/${postId}/comments`);
