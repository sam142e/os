import React from 'react';

export enum OSType {
  BOOT = 'BOOT',
  WINDOWS = 'WINDOWS',
  MACOS = 'MACOS',
  LINUX = 'LINUX',
  IOS = 'IOS',
  ANDROID = 'ANDROID'
}

export interface TerminalLine {
  id: string;
  type: 'input' | 'output' | 'error';
  content: string;
}

export interface AppIcon {
  id: string;
  name: string;
  icon: React.ReactNode;
  color?: string;
}

export interface WindowState {
  id: string;
  title: string;
  isOpen: boolean;
  isMinimized: boolean;
  content: React.ReactNode;
}