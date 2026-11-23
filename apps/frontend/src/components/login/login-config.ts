export type LoginFlowState = 'idle' | 'authorizing' | 'authenticated';

export interface PreviewUser {
  displayName: string;
  handle: string;
  initials: string;
  memberSince: string;
}

export const PREVIEW_USER: PreviewUser = {
  displayName: 'Devon',
  handle: '@devon',
  initials: 'DV',
  memberSince: 'Apr 2016',
};
