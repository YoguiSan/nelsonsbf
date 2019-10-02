import { action } from '../index';

export function changeViewmode(target, value) {
  action('CHANGE_VIEWMODE_REQUEST', {
    target,
    value
  });
}

export function changeTheme(value) {
  action('CHANGE_VIEWMODE_REQUEST', {
    target: 'theme',
    value
  });
}
