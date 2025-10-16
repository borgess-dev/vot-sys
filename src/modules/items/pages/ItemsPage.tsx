import {
  Avatar,
  Body2,
  LargeTitle,
  Table,
  TableBody,
  TableCell,
  TableCellLayout,
  TableHeader,
  TableHeaderCell,
  TableRow,
  type PresenceBadgeStatus,
} from '@fluentui/react-components';
import { useEffect } from 'react';
import { Screen } from '../../core/components/Screens/Screen';
import {
  DocumentPdfRegular,
  DocumentRegular,
  EditRegular,
  FolderRegular,
  OpenRegular,
  PeopleRegular,
  VideoRegular,
} from '@fluentui/react-icons';
import ItemsModuleActions from '../components/ItemsModuleActions';

const items = [
  {
    file: { label: 'Meeting notes', icon: <DocumentRegular /> },
    author: { label: 'Max Mustermann', status: 'available' },
    lastUpdated: { label: '7h ago', timestamp: 1 },
    lastUpdate: {
      label: 'You edited this',
      icon: <EditRegular />,
    },
  },
  {
    file: { label: 'Thursday presentation', icon: <FolderRegular /> },
    author: { label: 'Erika Mustermann', status: 'busy' },
    lastUpdated: { label: 'Yesterday at 1:45 PM', timestamp: 2 },
    lastUpdate: {
      label: 'You recently opened this',
      icon: <OpenRegular />,
    },
  },
  {
    file: { label: 'Training recording', icon: <VideoRegular /> },
    author: { label: 'John Doe', status: 'away' },
    lastUpdated: { label: 'Yesterday at 1:45 PM', timestamp: 2 },
    lastUpdate: {
      label: 'You recently opened this',
      icon: <OpenRegular />,
    },
  },
  {
    file: { label: 'Purchase order', icon: <DocumentPdfRegular /> },
    author: { label: 'Jane Doe', status: 'offline' },
    lastUpdated: { label: 'Tue at 9:30 AM', timestamp: 3 },
    lastUpdate: {
      label: 'You shared this in a Teams chat',
      icon: <PeopleRegular />,
    },
  },
];

const columns = [
  { columnKey: 'file', label: 'File' },
  { columnKey: 'author', label: 'Author' },
  { columnKey: 'lastUpdated', label: 'Last updated' },
  { columnKey: 'lastUpdate', label: 'Last update' },
];

export default function ItemsPage() {
  useEffect(() => {
    document.title = 'Tally | Items de Avaliação';
  }, []);

  return (
    <Screen.ScreenContainer spacing="lg" paddingX="lg" paddingY="md">
      <Screen.ScreenSlot
        width="full"
        height="fit"
        orientation="vertical"
        spacing="xs"
        paddingX="none"
        paddingY="none"
      >
        <LargeTitle className="text-neutral-800">Items de Avaliação</LargeTitle>
        <Body2 className="text-neutral-600">
          Nessa tela, você gerenciará os seus Items de Avaliação.
        </Body2>
      </Screen.ScreenSlot>
      <Screen.ScreenSlot
        width="full"
        height="fit"
        orientation="vertical"
        spacing="md"
        paddingX="none"
        paddingY="none"
      >
        <Screen.ScreenSlot
          width="full"
          height="fit"
          orientation="horizontal"
          spacing="sm"
          paddingX="none"
          paddingY="none"
        >
          <ItemsModuleActions />
        </Screen.ScreenSlot>
        <Screen.ScreenSlot
          width="full"
          height="fit"
          orientation="horizontal"
          spacing="sm"
          paddingX="none"
          paddingY="none"
        >
          <Table arial-label="Default table" style={{ minWidth: '510px' }}>
            <TableHeader>
              <TableRow>
                {columns.map((column) => (
                  <TableHeaderCell key={column.columnKey}>
                    {column.label}
                  </TableHeaderCell>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              {items.map((item) => (
                <TableRow key={item.file.label}>
                  <TableCell>
                    <TableCellLayout media={item.file.icon}>
                      {item.file.label}
                    </TableCellLayout>
                  </TableCell>
                  <TableCell>
                    <TableCellLayout
                      media={
                        <Avatar
                          aria-label={item.author.label}
                          name={item.author.label}
                          badge={{
                            status: item.author.status as PresenceBadgeStatus,
                          }}
                        />
                      }
                    >
                      {item.author.label}
                    </TableCellLayout>
                  </TableCell>
                  <TableCell>{item.lastUpdated.label}</TableCell>
                  <TableCell>
                    <TableCellLayout media={item.lastUpdate.icon}>
                      {item.lastUpdate.label}
                    </TableCellLayout>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Screen.ScreenSlot>
      </Screen.ScreenSlot>
    </Screen.ScreenContainer>
  );
}
