import { Body1Strong } from '@fluentui/react-components';
import { Add16Filled } from '@fluentui/react-icons';
import type { AddItemPropTypes } from '../../../types/VotingRoundPropTypes';

export default function AddItem({ text }: AddItemPropTypes) {
  return (
    <div className="flex flex-row justify-center items-center px-3 py-2 w-full gap-2 border-2 rounded-md bg-blue-50 hover:bg-blue-200 border-blue-800 border-dashed">
      <Add16Filled className='text-blue-800' />
      <Body1Strong className="text-blue-800">{ text }</Body1Strong>
    </div>
  );
}
