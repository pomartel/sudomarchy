// An unlisted post has a direct URL, but must stay out of discovery surfaces.
export function hasPostPage(data) {
  return !data.draft && new Date(data.pubDatetime).getTime() <= Date.now();
}

export function isListed(data) {
  return !data.unlisted && hasPostPage(data);
}
