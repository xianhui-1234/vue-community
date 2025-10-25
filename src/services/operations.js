import http from './http';

export const saveBanner = (payload) => http.post('/operations/banners', payload);
export const listBanners = (status) => http.get('/operations/banners', { params: status ? { status } : undefined });

export const saveRecommendation = (payload) => http.post('/operations/recommendations', payload);
export const listRecommendations = (placement, status) =>
  http.get('/operations/recommendations', {
    params: {
      ...(placement ? { placement } : {}),
      ...(status ? { status } : {})
    }
  });

export const saveTag = (payload) => http.post('/operations/tags', payload);
export const listTags = () => http.get('/operations/tags');

export const saveAnnouncement = (payload) => http.post('/operations/announcements', payload);
export const listAnnouncements = (status) =>
  http.get('/operations/announcements', { params: status ? { status } : undefined });

export const listTemplates = () => http.get('/operations/templates');
export const saveTemplate = (payload) => http.post('/operations/templates', payload);
