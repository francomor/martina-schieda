"use client"

import { useLexicalComposerContext } from "@lexical/react/LexicalComposerContext"
import { useEffect } from "react"
import { registerCodeHighlighting } from "@lexical/code"
import Prism from "prismjs"

// Load Prism CSS theme
import "prismjs/themes/prism-tomorrow.css"

// Load common languages
import "prismjs/components/prism-javascript"
import "prismjs/components/prism-typescript"
import "prismjs/components/prism-css"
import "prismjs/components/prism-json"
import "prismjs/components/prism-bash"

export function CodeHighlightPlugin() {
  const [editor] = useLexicalComposerContext()

  useEffect(() => {
    // Initialize Prism before registering code highlighting
    if (typeof window !== "undefined") {
      // @ts-ignore - Prism is available in the browser
      ;(window as any).Prism = Prism
    }

    return registerCodeHighlighting(editor)
  }, [editor])

  return null
}
