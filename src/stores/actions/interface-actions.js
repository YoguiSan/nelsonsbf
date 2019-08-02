import { action } from '../index';

export function changeViewmode(target, value) {
  action('CHANGE_VIEWMODE_REQUEST', {
    target,
    value
  });
}
