/**
 * src/components/ui/index.js
 * Barrel export for all reusable UI primitives.
 *
 * Usage:
 *   import { Button, Table, Modal, FormField, Card, StatCard, ToastProvider, useToast } from '../components/ui';
 */

export { default as Button }    from './Button';
export { default as Table }     from './Table';
export { default as Modal }     from './Modal';
export { default as FormField } from './FormField';
export { Card, StatCard }       from './Card';
export { ToastProvider, useToast } from './Toast';