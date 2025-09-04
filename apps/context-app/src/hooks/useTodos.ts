'use client';

import { useCallback } from 'react';
import { useAppContext } from '../context/AppContext';

export const useTodos = () => {
  const { state, dispatch } = useAppContext();

  const addTodo = useCallback((text: string) => {
    dispatch({ type: 'SET_LOADING', payload: true });
    
    setTimeout(() => {
      dispatch({ type: 'ADD_TODO', payload: { text } });
      dispatch({ type: 'SET_LOADING', payload: false });
    }, 500);
  }, [dispatch]);

  const toggleTodo = useCallback((id: string) => {
    dispatch({ type: 'TOGGLE_TODO', payload: { id } });
  }, [dispatch]);

  const deleteTodo = useCallback((id: string) => {
    dispatch({ type: 'DELETE_TODO', payload: { id } });
  }, [dispatch]);

  const setError = useCallback((error: string | null) => {
    dispatch({ type: 'SET_ERROR', payload: error });
  }, [dispatch]);

  return {
    todos: state.todos,
    loading: state.loading,
    error: state.error,
    addTodo,
    toggleTodo,
    deleteTodo,
    setError,
  };
};