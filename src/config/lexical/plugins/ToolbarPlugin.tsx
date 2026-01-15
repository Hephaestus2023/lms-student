import { useLexicalComposerContext } from '@lexical/react/LexicalComposerContext';
import {
  $getSelection,
  $isRangeSelection,
  $isRootOrShadowRoot,
  $isElementNode,
  CAN_REDO_COMMAND,
  CAN_UNDO_COMMAND,
  FORMAT_TEXT_COMMAND,
  FORMAT_ELEMENT_COMMAND,
  REDO_COMMAND,
  SELECTION_CHANGE_COMMAND,
  UNDO_COMMAND,
  type ElementFormatType,
} from 'lexical';
import { mergeRegister } from '@lexical/utils';
import { useCallback, useEffect, useRef, useState } from 'react';
import {
  Bold,
  Italic,
  Underline,
  Strikethrough,
  Code,
  Undo,
  Redo,
  AlignLeft,
  AlignCenter,
  AlignRight,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { TextFormatType } from 'lexical';

const LowPriority = 1;

function Divider() {
  return <div className="w-px h-6 bg-gray-300 mx-1" />;
}

export function ToolbarPlugin() {
  const [editor] = useLexicalComposerContext();
  const toolbarRef = useRef(null);
  const [canUndo, setCanUndo] = useState(false);
  const [canRedo, setCanRedo] = useState(false);
  const [isBold, setIsBold] = useState(false);
  const [isItalic, setIsItalic] = useState(false);
  const [isUnderline, setIsUnderline] = useState(false);
  const [isStrikethrough, setIsStrikethrough] = useState(false);
  const [isCode, setIsCode] = useState(false);
  const [alignment, setAlignment] = useState<ElementFormatType>('left');

  const updateToolbar = useCallback(() => {
    const selection = $getSelection();
    if ($isRangeSelection(selection)) {
      setIsBold(selection.hasFormat('bold'));
      setIsItalic(selection.hasFormat('italic'));
      setIsUnderline(selection.hasFormat('underline'));
      setIsStrikethrough(selection.hasFormat('strikethrough'));
      setIsCode(selection.hasFormat('code'));

      // Lấy element top-level chứa anchor
      const anchorNode = selection.anchor.getNode();
      const element = $isRootOrShadowRoot(anchorNode) ? anchorNode : anchorNode.getTopLevelElementOrThrow();

      if ($isElementNode(element)) {
        // getFormatType() chỉ có trên ElementNode
        const fmt = element.getFormatType(); // type: ElementFormatType | ""
        setAlignment((fmt === '' ? 'left' : fmt) as ElementFormatType);
      } else {
        setAlignment('left');
      }
    }
  }, [editor]);

  useEffect(() => {
    return mergeRegister(
      editor.registerUpdateListener(({ editorState }) => {
        editorState.read(() => {
          updateToolbar();
        });
      }),
      editor.registerCommand(
        SELECTION_CHANGE_COMMAND,
        (_payload, _newEditor) => {
          updateToolbar();
          return false;
        },
        LowPriority
      ),
      editor.registerCommand(
        CAN_UNDO_COMMAND,
        (payload) => {
          setCanUndo(payload);
          return false;
        },
        LowPriority
      ),
      editor.registerCommand(
        CAN_REDO_COMMAND,
        (payload) => {
          setCanRedo(payload);
          return false;
        },
        LowPriority
      )
    );
  }, [editor, updateToolbar]);

  const handleFormatText = (format: TextFormatType) => {
    editor.dispatchCommand(FORMAT_TEXT_COMMAND, format);
  };

  const handleAlignment = (alignType: ElementFormatType) => {
    editor.dispatchCommand(FORMAT_ELEMENT_COMMAND, alignType);
  };

  return (
    <div className="flex items-center gap-1 p-2 border-b border-gray-200 bg-gray-50" ref={toolbarRef}>
      {/* Undo/Redo */}
      <Button
        variant="ghost"
        size="sm"
        disabled={!canUndo}
        onClick={() => {
          editor.dispatchCommand(UNDO_COMMAND, undefined);
        }}
        className="h-8 w-8 p-0 hover:bg-gray-200"
        aria-label="Hoàn tác"
      >
        <Undo className="h-4 w-4" />
      </Button>

      <Button
        variant="ghost"
        size="sm"
        disabled={!canRedo}
        onClick={() => {
          editor.dispatchCommand(REDO_COMMAND, undefined);
        }}
        className="h-8 w-8 p-0 hover:bg-gray-200"
        aria-label="Làm lại"
      >
        <Redo className="h-4 w-4" />
      </Button>

      <Divider />

      {/* Text Formatting */}
      <Button
        variant="ghost"
        size="sm"
        onClick={() => handleFormatText('bold')}
        className={`h-8 w-8 p-0 hover:bg-gray-200 ${isBold ? 'bg-blue-100 text-blue-600' : ''}`}
        aria-label="In đậm"
        aria-pressed={isBold}
      >
        <Bold className="h-4 w-4" />
      </Button>

      <Button
        variant="ghost"
        size="sm"
        onClick={() => handleFormatText('italic')}
        className={`h-8 w-8 p-0 hover:bg-gray-200 ${isItalic ? 'bg-blue-100 text-blue-600' : ''}`}
        aria-label="In nghiêng"
        aria-pressed={isItalic}
      >
        <Italic className="h-4 w-4" />
      </Button>

      <Button
        variant="ghost"
        size="sm"
        onClick={() => handleFormatText('underline')}
        className={`h-8 w-8 p-0 hover:bg-gray-200 ${isUnderline ? 'bg-blue-100 text-blue-600' : ''}`}
        aria-label="Gạch chân"
        aria-pressed={isUnderline}
      >
        <Underline className="h-4 w-4" />
      </Button>

      <Button
        variant="ghost"
        size="sm"
        onClick={() => handleFormatText('strikethrough')}
        className={`h-8 w-8 p-0 hover:bg-gray-200 ${isStrikethrough ? 'bg-blue-100 text-blue-600' : ''}`}
        aria-label="Gạch ngang"
        aria-pressed={isStrikethrough}
      >
        <Strikethrough className="h-4 w-4" />
      </Button>

      <Button
        variant="ghost"
        size="sm"
        onClick={() => handleFormatText('code')}
        className={`h-8 w-8 p-0 hover:bg-gray-200 ${isCode ? 'bg-blue-100 text-blue-600' : ''}`}
        aria-label="Mã code"
        aria-pressed={isCode}
      >
        <Code className="h-4 w-4" />
      </Button>

      <Divider />

      {/* Text Alignment */}
      <Button
        variant="ghost"
        size="sm"
        onClick={() => handleAlignment('left')}
        className={`h-8 w-8 p-0 hover:bg-gray-200 ${alignment === 'left' ? 'bg-blue-100 text-blue-600' : ''}`}
        aria-label="Căn trái"
        aria-pressed={alignment === 'left'}
      >
        <AlignLeft className="h-4 w-4" />
      </Button>

      <Button
        variant="ghost"
        size="sm"
        onClick={() => handleAlignment('center')}
        className={`h-8 w-8 p-0 hover:bg-gray-200 ${alignment === 'center' ? 'bg-blue-100 text-blue-600' : ''}`}
        aria-label="Căn giữa"
        aria-pressed={alignment === 'center'}
      >
        <AlignCenter className="h-4 w-4" />
      </Button>

      <Button
        variant="ghost"
        size="sm"
        onClick={() => handleAlignment('right')}
        className={`h-8 w-8 p-0 hover:bg-gray-200 ${alignment === 'right' ? 'bg-blue-100 text-blue-600' : ''}`}
        aria-label="Căn phải"
        aria-pressed={alignment === 'right'}
      >
        <AlignRight className="h-4 w-4" />
      </Button>
    </div>
  );
}
