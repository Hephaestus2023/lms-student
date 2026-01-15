'use client';

import { LexicalComposer } from '@lexical/react/LexicalComposer';
import { ContentEditable } from '@lexical/react/LexicalContentEditable';
import { HistoryPlugin } from '@lexical/react/LexicalHistoryPlugin';
import { OnChangePlugin } from '@lexical/react/LexicalOnChangePlugin';
import { LexicalErrorBoundary } from '@lexical/react/LexicalErrorBoundary';
import { RichTextPlugin } from '@lexical/react/LexicalRichTextPlugin';
import { ToolbarPlugin } from '@/config/lexical/plugins/ToolbarPlugin';

import { $convertToMarkdownString, TRANSFORMERS } from '@lexical/markdown';
import { MarkdownShortcutPlugin } from '@lexical/react/LexicalMarkdownShortcutPlugin';

import { HeadingNode, QuoteNode } from '@lexical/rich-text';
import { ListNode, ListItemNode } from '@lexical/list';
import { CodeNode, CodeHighlightNode } from '@lexical/code';
import { LinkNode } from '@lexical/link';
import { HorizontalRuleNode } from '@lexical/react/LexicalHorizontalRuleNode';

import { useCommonTranslation } from '@/hooks/useTranslation';

const lexicalTheme = {
  text: {
    bold: 'font-bold',
    italic: 'italic',
    underline: 'underline',
    strikethrough: 'line-through',
    code: 'bg-gray-100 px-1 py-0.5 rounded text-sm font-mono',
  },
};

function onError(error: Error) {
  console.error(error);
}

const initialConfig = {
  namespace: 'MyEditor',
  theme: lexicalTheme,
  onError,
  nodes: [HeadingNode, QuoteNode, ListNode, ListItemNode, CodeNode, CodeHighlightNode, LinkNode, HorizontalRuleNode],
};

interface LexicalProps {
  handleContentChange: (value: string) => void;
}

export default function LexicalEditor({ handleContentChange }: LexicalProps) {
  const { t: tCommon } = useCommonTranslation();

  return (
    <div className="w-full max-w-4xl mx-auto">
      <LexicalComposer initialConfig={initialConfig}>
        <div className="border border-gray-300 rounded-lg overflow-hidden bg-white">
          <ToolbarPlugin />
          <div className="relative">
            <RichTextPlugin
              placeholder={
                <div className="absolute top-4 left-4 text-gray-400 pointer-events-none select-none">
                  {tCommon('form.input_placeholder')}
                </div>
              }
              contentEditable={
                <ContentEditable className="min-h-[100px] p-4 outline-none resize-none text-sm leading-relaxed focus:ring-0" />
              }
              ErrorBoundary={LexicalErrorBoundary}
            />

            <OnChangePlugin
              onChange={(editorState) => {
                editorState.read(() => {
                  const markdown = $convertToMarkdownString(TRANSFORMERS);
                  handleContentChange(markdown);
                });
              }}
            />

            <MarkdownShortcutPlugin transformers={TRANSFORMERS} />

            <HistoryPlugin />
          </div>
        </div>
      </LexicalComposer>
    </div>
  );
}
