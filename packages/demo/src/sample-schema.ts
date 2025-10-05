import { type FormSchema } from '../../docu-form/src';
import { Tag, Users, CheckCircle, GitBranch } from 'lucide-react';
import { createElement } from 'react';

export const sampleSchema: FormSchema = {
  metadataFields: [
    {
      id: 'status',
      label: 'Status',
      icon: createElement(CheckCircle, { size: 16 }),
      type: 'select',
      options: [
        { label: 'Todo', value: 'todo' },
        { label: 'In Progress', value: 'in-progress' },
        { label: 'Done', value: 'done' },
      ],
    },
    {
      id: 'assignees',
      label: 'Assignees',
      icon: createElement(Users, { size: 16 }),
      type: 'multiselect',
      options: [
        { label: 'Chris R.', value: 'chris' },
        { label: 'Jane D.', value: 'jane' },
        { label: 'Tom B.', value: 'tom' },
      ],
    },
    {
      id: 'tags',
      label: 'Tags',
      icon: createElement(Tag, { size: 16 }),
      type: 'array',
    },
    {
      id: 'isPublic',
      label: 'Public',
      icon: createElement(GitBranch, { size: 16 }),
      type: 'toggle',
    },
  ],
  documentFields: [
    {
      id: 'title',
      level: 'h1',
      placeholder: 'Task Title',
    },
    {
      id: 'description',
      level: 'p',
      placeholder: 'Describe the task in detail...',
      mentions: [
        {
          trigger: '@',
          targetFields: [
            { fieldId: 'assignees', allowUpdate: true },
            { fieldId: 'status', allowUpdate: true },
          ],
        },
        {
          trigger: '#',
          targetFields: [
            { fieldId: 'tags', allowUpdate: true },
          ],
        },
      ],
    },
  ],
};
