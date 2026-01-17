import { atom } from 'recoil';

export interface CarrotItem {
  id: string;
  title: string;
  price: string;
  region: string;
  imageUrl: string;
  link: string;
}

export const searchResultsState = atom<CarrotItem[]>({
  key: 'searchResultsState',
  default: [],
});

export const loadingState = atom<boolean>({
  key: 'loadingState',
  default: false,
});

export const keywordState = atom<string>({
    key: 'keywordState',
    default: '',
});
