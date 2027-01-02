import type { ReactNode } from 'react'
import { NotesPreviewProvider } from './notes-preview-context'
import './notes.css'

export default function NotesLayout({ children }: { children: ReactNode }) {
  return <NotesPreviewProvider>{children}</NotesPreviewProvider>
}
