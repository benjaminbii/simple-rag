import { useDispatch, useSelector } from 'react-redux';
import type { RootState, AppDispatch } from './store';

/**
 * Typed version of useDispatch.
 * Allows components to dispatch actions with the correct TypeScript types.
 */
export const useAppDispatch = useDispatch.withTypes<AppDispatch>();

/**
 * Typed version of useSelector.
 * Allows components to read Redux state with full TypeScript support.
 */
export const useAppSelector = useSelector.withTypes<RootState>();
