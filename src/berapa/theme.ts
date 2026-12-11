import {staticFile} from 'remotion';

export const C = {
  sand: '#F4EAD8',
  sandDark: '#E8D9BE',
  emerald: '#0E6A4E',
  emeraldDark: '#0A4A37',
  emeraldLight: '#5FA383',
  gold: '#C9A04A',
  goldLight: '#E8CF8F',
  ink: '#2B2A26',
  white: '#FFFDF8',
  skin: '#E2B98F',
  skin2: '#C99A6E',
  red: '#B9543F',
};

export const HEAD = '"PoppinsX", "Poppins", Arial, sans-serif';
export const SERIF = '"PlayfairX", Georgia, serif';

export const FONT_FILES = [
  {family: 'PoppinsX', weight: '500', file: 'fonts/Poppins-Medium.ttf'},
  {family: 'PoppinsX', weight: '700', file: 'fonts/Poppins-Bold.ttf'},
  {family: 'PoppinsX', weight: '800', file: 'fonts/Poppins-ExtraBold.ttf'},
  {family: 'PlayfairX', weight: '700', file: 'fonts/PlayfairDisplay-Bold.ttf'},
].map((f) => ({...f, url: staticFile(f.file)}));
