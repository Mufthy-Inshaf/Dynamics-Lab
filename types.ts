/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React from 'react';

export interface SectionProps {
  id: string;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  className?: string;
}

export interface ProjectType {
  title: string;
  category: string;
  image: string;
  description: string;
}

export interface NavLink {
    name: string;
    href: string;
}
