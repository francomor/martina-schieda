"use client"

import { LexicalComposer } from "@lexical/react/LexicalComposer"
import { RichTextPlugin } from "@lexical/react/LexicalRichTextPlugin"
import { ContentEditable } from "@lexical/react/LexicalContentEditable"
import { HistoryPlugin } from "@lexical/react/LexicalHistoryPlugin"
import { AutoFocusPlugin } from "@lexical/react/LexicalAutoFocusPlugin"
import { LexicalErrorBoundary } from "@lexical/react/LexicalErrorBoundary"
import { HeadingNode, QuoteNode } from "@lexical/rich-text"
import { ListItemNode, ListNode } from "@lexical/list"
import { LinkNode } from "@lexical/link"
import { CodeNode, CodeHighlightNode } from "@lexical/code"
import { MarkdownShortcutPlugin } from "@lexical/react/LexicalMarkdownShortcutPlugin"
import { TRANSFORMERS, $convertFromMarkdownString, $convertToMarkdownString } from "@lexical/markdown"
import { OnChangePlugin } from "@lexical/react/LexicalOnChangePlugin"
import { useLexicalComposerContext } from "@lexical/react/LexicalComposerContext"
import { $getRoot, type EditorState } from "lexical"
import { useEffect } from "react"
import { ToolbarPlugin } from "./toolbar-plugin"
import { ImageNode } from "./image-node"
import { ImagePlugin } from "./image-plugin"
import { CodeHighlightPlugin } from "./code-highlight-plugin"

const theme = {
  paragraph: "mb-2",
  heading: {
    h1: "text-3xl font-bold mb-4",
    h2: "text-2xl font-bold mb-3",
    h3: "text-xl font-semibold mb-2",
  },
  list: {
    ul: "list-disc ml-6 mb-2",
    ol: "list-decimal ml-6 mb-2",
  },
  quote: "border-l-4 border-primary pl-4 italic my-4",
  link: "text-primary underline",
}

function onError(error: Error) {
  console.error(error)
}

interface LexicalEditorProps {
  initialContent?: string
  onChange: (markdown: string) => void
}

function InitialContentPlugin({ content }: { content: string }) {
  const [editor] = useLexicalComposerContext()

  useEffect(() => {
    // Only load initial content once when component mounts
    if (!content) return

    editor.update(() => {
      $convertFromMarkdownString(content, TRANSFORMERS)
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return null
}

export function LexicalEditor({ initialContent = "", onChange }: LexicalEditorProps) {
  const initialConfig = {
    namespace: "BlogEditor",
    theme,
    onError,
    nodes: [HeadingNode, QuoteNode, ListNode, ListItemNode, LinkNode, ImageNode, CodeNode, CodeHighlightNode],
  }

  const handleChange = (editorState: EditorState) => {
    editorState.read(() => {
      const markdown = $convertToMarkdownString(TRANSFORMERS)
      onChange(markdown)
    })
  }

  return (
    <LexicalComposer initialConfig={initialConfig}>
      <div className="relative border rounded-lg overflow-hidden bg-background">
        <ToolbarPlugin />
        <div className="relative">
          <RichTextPlugin
            contentEditable={<ContentEditable className="min-h-[400px] p-4 outline-none prose prose-sm max-w-none" />}
            placeholder={
              <div className="absolute top-4 left-4 text-muted-foreground pointer-events-none">
                Escribe el contenido del artículo...
              </div>
            }
            ErrorBoundary={LexicalErrorBoundary}
          />
          <OnChangePlugin onChange={handleChange} />
          <HistoryPlugin />
          <AutoFocusPlugin />
          <MarkdownShortcutPlugin transformers={TRANSFORMERS} />
          <ImagePlugin />
          <CodeHighlightPlugin />
          {initialContent && <InitialContentPlugin content={initialContent} />}
        </div>
      </div>
    </LexicalComposer>
  )
}
