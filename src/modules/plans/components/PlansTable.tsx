import { useCallback, useEffect, useState } from 'react';
import { useSkeletonStyles } from '../../clientCompanies/styles/ClientCompaniesStyles';
import type { PlanItem, PlansTablePropTypes } from '../types/PlansTableTypes';
import {
  Badge,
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
  formatPhoneNumber,
  formatDateToBR,
} from '../../core/utils/formats';
import { columns } from '../constants/PlansTableConstants';
import CreatorView from '../../core/components/Table/CreatorView/CreatorView';

export default function PlansTable({
  loading,
  data,
  onSelectionUpdate,
  onSelectionsUpdate,
}: PlansTablePropTypes) {
  const [items, setItems] = useState<PlanItem[]>([]);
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
  } = useTableFeatures<PlanItem>(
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
              <TableHeaderCell style={{ width: '5rem', whiteSpace: 'nowrap' }}>
                Código
              </TableHeaderCell>
              <TableHeaderCell>Nome</TableHeaderCell>
              {window.innerWidth >= 1280 && (
                <>
                  <TableHeaderCell
                    style={{ width: '10rem', whiteSpace: 'nowrap' }}
                  >
                    Categoria
                  </TableHeaderCell>
                  <TableHeaderCell
                    style={{ width: '7rem', whiteSpace: 'nowrap' }}
                  >
                    Preço
                  </TableHeaderCell>
                  <TableHeaderCell
                    style={{ width: '7rem', whiteSpace: 'nowrap' }}
                  >
                    Usuários
                  </TableHeaderCell>
                  <TableHeaderCell
                    style={{ width: '8rem', whiteSpace: 'nowrap' }}
                  >
                    Eventos Ativos
                  </TableHeaderCell>
                  <TableHeaderCell
                    style={{ width: '8rem', whiteSpace: 'nowrap' }}
                  >
                    Juízes Técnicos
                  </TableHeaderCell>
                  <TableHeaderCell
                    style={{ width: '10rem', whiteSpace: 'nowrap' }}
                  >
                    Personaliza Votação?
                  </TableHeaderCell>
                  <TableHeaderCell
                    style={{ width: '7rem', whiteSpace: 'nowrap' }}
                  >
                    Status
                  </TableHeaderCell>
                  <TableHeaderCell>Criado Por</TableHeaderCell>
                  <TableHeaderCell>Modificado em</TableHeaderCell>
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
                  <TableCellLayout>{item.name.content}</TableCellLayout>
                </TableCell>
                {window.innerWidth >= 1280 && (
                  <>
                    <TableCell>
                      <TableCellLayout>
                        {item.planCategory.content}
                      </TableCellLayout>
                    </TableCell>
                    <TableCell>
                      {formatCpfCnpj(item.price.content.toString())}
                    </TableCell>
                    <TableCell>
                      <TableCellLayout>
                        {item.usersLimit.content}
                      </TableCellLayout>
                    </TableCell>
                    <TableCell>
                      <TableCellLayout>
                        {formatPhoneNumber(
                          item.activeEventsLimit.content.toString(),
                        )}
                      </TableCellLayout>
                    </TableCell>
                    <TableCell>
                      <TableCellLayout>
                        {item.technicalJudgesLimit.content}
                      </TableCellLayout>
                    </TableCell>
                    <TableCell>
                      <TableCellLayout>
                        <Badge
                          appearance="tint"
                          color={
                            item.personalizeVotingPage.content.toString() ===
                            'true'
                              ? 'success'
                              : 'danger'
                          }
                        >
                          {item.personalizeVotingPage.content.toString() ===
                          'true'
                            ? 'Sim'
                            : 'Não'}
                        </Badge>
                      </TableCellLayout>
                    </TableCell>
                    <TableCell>
                      <TableCellLayout>
                        <Badge
                          appearance="tint"
                          color={
                            item.active.content.toString() ===
                            'true'
                              ? 'success'
                              : 'danger'
                          }
                        >
                          {item.active.content.toString() ===
                          'true'
                            ? 'Ativo'
                            : 'Inativo'}
                        </Badge>
                      </TableCellLayout>
                    </TableCell>
                    <TableCell>
                      <TableCellLayout
                        style={{ width: 'max-content', whiteSpace: 'nowrap' }}
                      >
                        <CreatorView
                          name={item.creatorName.content.toString()}
                          createdAt={formatDateToBR(
                            new Date(item.createdAt.content.toString()),
                          )}
                        />
                      </TableCellLayout>
                    </TableCell>
                    <TableCell>
                      <TableCellLayout>
                        {formatDateToBR(
                          new Date(item.updatedAt.content.toString()),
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
