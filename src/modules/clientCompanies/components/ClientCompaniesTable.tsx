import {
  Skeleton,
  SkeletonItem,
  Table,
  TableBody,
  TableCell,
  TableCellLayout,
  TableHeader,
  TableHeaderCell,
  TableRow,
  TableSelectionCell,
  useTableFeatures,
  useTableSelection,
} from '@fluentui/react-components';
import {
  formatCpfCnpj,
  formatDateToBR,
  formatPhoneNumber,
} from '../../core/utils/formats';
import { useCallback, useEffect, useState } from 'react';
import type {
  ClientCompaniesTablePropTypes,
  ClientCompanyItem,
} from '../types/ClientCompaniesTableTypes';
import { columns } from '../constants/ClientCompaniesTableConstants';
import { useSkeletonStyles } from '../styles/ClientCompaniesStyles';

export default function ClientCompaniesTable({
  loading,
  data,
  onSelectionUpdate,
  onSelectionsUpdate,
}: ClientCompaniesTablePropTypes) {
  const [items, setItems] = useState<ClientCompanyItem[]>([]);
  const skeletonStyles = useSkeletonStyles();
  const {
    getRows,
    selection: {
      allRowsSelected,
      someRowsSelected,
      toggleAllRows,
      toggleRow,
      isRowSelected,
      selectedRows,
    },
  } = useTableFeatures<ClientCompanyItem>(
    {
      columns,
      items,
    },
    [
      useTableSelection({
        selectionMode: 'multiselect',
        defaultSelectedItems: new Set([]),
      }),
    ],
  );

  const rows = getRows((row) => {
    const selected = isRowSelected(row.item.id.content.toString());
    return {
      ...row,
      onClick: (e: React.MouseEvent) => {
        toggleRow(e, row.item.id.content.toString());
      },
      onKeyDown: (e: React.KeyboardEvent) => {
        if (e.key === ' ') {
          e.preventDefault();
          toggleRow(e, row.item.id.content.toString());
        }
      },
      selected,
      appearance: selected ? ('brand' as const) : ('none' as const),
    };
  });

  const toggleAllKeydown = useCallback(
    (e: React.KeyboardEvent<HTMLDivElement>) => {
      if (e.key === ' ') {
        toggleAllRows(e);
        e.preventDefault();
      }
    },
    [toggleAllRows],
  );

  useEffect(() => {
    if (selectedRows.size > 0) {
      const lastSelectedKey = Array.from(selectedRows).pop() as string;
      onSelectionUpdate(parseInt(lastSelectedKey));
    } else {
      onSelectionUpdate(null);
    }
    onSelectionsUpdate(
      Array.from(selectedRows).map((itens) => parseInt(itens.toString())),
    );
  }, [onSelectionUpdate, onSelectionsUpdate, selectedRows]);

  useEffect(() => {
    setItems(data);
  }, [data]);

  return (
    <>
      {!loading ? (
        <Table arial-label="Default table" style={{ minWidth: '256px' }}>
          <TableHeader>
            <TableRow>
              <TableSelectionCell
                checked={
                  allRowsSelected ? true : someRowsSelected ? 'mixed' : false
                }
                onClick={toggleAllRows}
                onKeyDown={toggleAllKeydown}
                checkboxIndicator={{ 'aria-label': 'Select all rows ' }}
              />
              <TableHeaderCell style={{ width: '5rem', whiteSpace: 'nowrap' }}>Código</TableHeaderCell>
              <TableHeaderCell>Nome Fantasia</TableHeaderCell>
              {window.innerWidth >= 1280 && (
                <>
                  <TableHeaderCell>Razão Social</TableHeaderCell>
                  <TableHeaderCell>CPF/CNPJ</TableHeaderCell>
                  <TableHeaderCell>E-mail de Contato</TableHeaderCell>
                  <TableHeaderCell>Telefone de Contato</TableHeaderCell>
                  <TableHeaderCell>Nome do Responsável</TableHeaderCell>
                  <TableHeaderCell>Última Modificação</TableHeaderCell>
                  <TableHeaderCell>Criada em</TableHeaderCell>
                </>
              )}
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map(({ item, selected, onClick, onKeyDown, appearance }) => (
              <TableRow
                key={item.id.content.toString()}
                onClick={onClick}
                onKeyDown={onKeyDown}
                aria-selected={selected}
                appearance={appearance}
              >
                <TableSelectionCell
                  checked={selected}
                  checkboxIndicator={{ 'aria-label': 'Select row' }}
                />
                <TableCell>
                  <TableCellLayout>{item.id.content}</TableCellLayout>
                </TableCell>
                <TableCell>
                  <TableCellLayout>{item.fantasyName.content}</TableCellLayout>
                </TableCell>
                {window.innerWidth >= 1280 && (
                  <>
                    <TableCell>
                      <TableCellLayout>
                        {item.corporateReason.content}
                      </TableCellLayout>
                    </TableCell>
                    <TableCell>
                      {formatCpfCnpj(item.registration.content.toString())}
                    </TableCell>
                    <TableCell>
                      <TableCellLayout>
                        {item.contactEmail.content}
                      </TableCellLayout>
                    </TableCell>
                    <TableCell>
                      <TableCellLayout>
                        {formatPhoneNumber(
                          item.contactNumber.content.toString(),
                        )}
                      </TableCellLayout>
                    </TableCell>
                    <TableCell>
                      <TableCellLayout>
                        {item.responsibleName.content}
                      </TableCellLayout>
                    </TableCell>
                    <TableCell>
                      <TableCellLayout>
                        {formatDateToBR(
                          new Date(item.updatedAt.content.toString()),
                        )}
                      </TableCellLayout>
                    </TableCell>
                    <TableCell>
                      <TableCellLayout>
                        {formatDateToBR(
                          new Date(item.createdAt.content.toString()),
                        )}
                      </TableCellLayout>
                    </TableCell>
                  </>
                )}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      ) : (
        <Skeleton className={skeletonStyles.rootTable}>
          <SkeletonItem className={skeletonStyles.tableHeader} />
          <SkeletonItem className={skeletonStyles.tableRow} />
          <SkeletonItem className={skeletonStyles.tableRow} />
          <SkeletonItem className={skeletonStyles.tableRow} />
        </Skeleton>
      )}
    </>
  );
}
