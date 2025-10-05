import { forwardRef, useEffect, useImperativeHandle, useState, type KeyboardEvent } from 'react';
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Placeholder from '@tiptap/extension-placeholder';
import Mention from '@tiptap/extension-mention';
import type { DocumentField, MetadataField } from '../types';

// --- Mention Suggestion Component (requires tippy.js) ---
// This is a simplified implementation. A production version would use a more robust component.
const MentionList = forwardRef((props: any, ref) => {
  const [selectedIndex, setSelectedIndex] = useState(0);

  const selectItem = (index: number) => {
    if (!props.items[index]) return;
    props.command({ id: props.items[index] });
  };

  useEffect(() => setSelectedIndex(0), [props.items]);

  useImperativeHandle(ref, () => ({
    onKeyDown: ({ event }: { event: KeyboardEvent }) => {
      if (event.key === 'ArrowUp') {
        setSelectedIndex((selectedIndex + props.items.length - 1) % props.items.length);
        return true;
      }
      if (event.key === 'ArrowDown') {
        setSelectedIndex((selectedIndex + 1) % props.items.length);
        return true;
      }
      if (event.key === 'Enter') {
        selectItem(selectedIndex);
        return true;
      }
      return false;
    },
  }));

  if (props.items.length === 0) {
    return null;
  }

  return (
    <div className="bg-white border rounded-lg shadow-xl p-2 z-50">
      {props.items.map((item: any, index: number) => (
        <button
          key={index}
          className={`flex items-center w-full text-left px-3 py-2 text-sm rounded-md ${index === selectedIndex ? 'bg-gray-100' : ''}`}
          onClick={() => selectItem(index)}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
});

// --- Tiptap Input Component ---

export type TiptapInputProps = {
  content: string;
  onChange: (newContent: string) => void;
  level: DocumentField['level'];
  placeholder: string;
  metadataFields: MetadataField[];
  mentionConfig?: DocumentField['mentions'];
  onMetadataUpdate: (fieldId: string, newValue: any) => void;
  style?: React.CSSProperties;
  className?: string;
};

const levelToClass: Record<DocumentField['level'], string> = {
  h1: 'text-3xl font-bold',
  h2: 'text-2xl font-semibold',
  h3: 'text-xl font-semibold',
  p: 'text-base',
};

export const TiptapInput = ({ content, onChange, level, placeholder, metadataFields, mentionConfig, onMetadataUpdate, style, className }: TiptapInputProps) => {
  const editor = useEditor({
    extensions: [
      StarterKit, // Using the full, unconfigured StarterKit
      Placeholder.configure({ placeholder }),
      ...(mentionConfig?.map(mc => {
        return Mention.configure({
          HTMLAttributes: { class: 'bg-blue-100 text-blue-700 rounded px-1' },
          suggestion: {
            items: ({ query }) => {
              const [fieldQuery, valueQuery] = query.split(':');
              const target = mc.targetFields.find(f => f.fieldId.toLowerCase().startsWith(fieldQuery.toLowerCase()));
              if (!target) return [];

              const targetField = metadataFields.find(mf => mf.id === target.fieldId);
              if (!targetField) return [];

              if (target.allowUpdate && typeof valueQuery === 'string') {
                return targetField.options
                  ?.filter(opt => opt.label.toLowerCase().startsWith(valueQuery.toLowerCase()))
                  .map(opt => ({ label: `${targetField.label}: ${opt.label}`, id: { fieldId: targetField.id, value: opt.value } })) || [];
              }
              
              if (typeof valueQuery === 'undefined') {
                return [{ label: targetField.label, id: { fieldId: targetField.id } }];
              }

              return [];
            },
            render: () => {
              let component: any;
              let popup: any;
              // This is a hacky way to deal with tippy.js in a React world
              // @ts-ignore
              const tippy = window.tippy;

              return {
                onStart: props => {
                  if (!tippy) return;
                  component = new (MentionList as any)(props);
                  popup = tippy('body', {
                    getReferenceClientRect: props.clientRect,
                    appendTo: () => document.body,
                    content: component.element,
                    showOnCreate: true,
                    interactive: true,
                    trigger: 'manual',
                    placement: 'bottom-start',
                  });
                },
                onUpdate(props) {
                  component?.updateProps(props);
                  popup?.setProps({ getReferenceClientRect: props.clientRect });
                },
                onKeyDown({ event }) {
                  return component?.ref?.onKeyDown({ event });
                },
                onExit() {
                  popup?.destroy();
                },
              }
            },
            command: ({ editor, range, props: mentionProps }: any) => {
              if (typeof mentionProps.id.value !== 'undefined') {
                onMetadataUpdate(mentionProps.id.fieldId, mentionProps.id.value);
                // Clear the trigger text
                editor.chain().focus().deleteRange(range).run();
                return;
              }
              editor.chain().focus().insertContent(`${mc.trigger}${mentionProps.id.fieldId} `).run();
            },
          },
        });
      }) || []),
    ],
    content,
    onUpdate: ({ editor }) => {
      onChange(editor.getText());
    },
    editorProps: {
        attributes: {
            class: `w-full outline-none ${levelToClass[level]}`,
        },
    },
    onCreate: ({ editor }) => {
        // A bit of a hack to style the placeholder text color
        editor.view.dom.setAttribute('data-placeholder-color', 'text-gray-400');
    }
  });

  useEffect(() => {
    if (!document.querySelector('script[src*="tippy.js"]')) {
        const script = document.createElement('script');
        script.src = "https://unpkg.com/tippy.js@6";
        script.async = true;
        document.body.appendChild(script);
    }
  }, []);

  return (
    <div style={style} className={className}>
      <EditorContent editor={editor} />
    </div>
  );
};