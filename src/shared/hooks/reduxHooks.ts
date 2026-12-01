import { useDispatch, useSelector } from 'react-redux';
import type { AppDispatch, RootState } from '../../app/store';
import { AppTheme, getTheme } from '../theme';

export const useAppDispatch = useDispatch.withTypes<AppDispatch>();
export const useAppSelector = useSelector.withTypes<RootState>();

export function useAppTheme(): AppTheme {
  const isDark = useAppSelector(state => state.theme.isDark);
  return getTheme(isDark);
}
