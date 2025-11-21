import React from 'react';

export interface City {
  name: string;
  description: string;
  imageUrl: string;
  tags: string[];
}

export interface ServiceItem {
  title: string;
  description: string;
  icon: React.ReactNode;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
}

export enum LoadState {
  IDLE,
  LOADING,
  SUCCESS,
  ERROR
}