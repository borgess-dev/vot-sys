import { useEffect, useState } from 'react';
import { useSkeletonStyles } from '../../clientCompanies/styles/ClientCompaniesStyles';
import { useButtonStyles } from '../../core/styles/buttonStyles';
import type { PlansActionsPropTypes } from '../types/PlansPropTypes';
import { Button, Skeleton, SkeletonItem } from '@fluentui/react-components';
import {
  Add20Regular,
  Delete20Regular,
  Edit20Regular,
} from '@fluentui/react-icons';
import ConfirmationDialog from '../../core/components/Dialog/Dialog';
import { Screen } from '../../core/components/Screens/Screen';
import PlanDrawer from './PlansDrawer';
import { deletePlans } from '../services/PlanService';

export default function PlanActions({
  onUpdate,
  planId,
  plansIds,
  loading,
}: PlansActionsPropTypes) {
  const styles = useButtonStyles();

  const skeletonStyles = useSkeletonStyles();

  const [isDrawerOpen, setDrawerOpen] = useState(false);
  const [isDeleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [isEditDisabled, setEditDisabled] = useState(true);
  const [isDeleteDisabled, setIsDeletedDisabled] = useState(true);
  const [action, setAction] = useState<'include' | 'edit'>('include');

  useEffect(() => {
    if (plansIds.length === 1) {
      setEditDisabled(false);
    } else {
      setEditDisabled(true);
    }
  }, [plansIds]);

  useEffect(() => {
    if (plansIds.length === 0) {
      setIsDeletedDisabled(true);
    } else {
      setIsDeletedDisabled(false);
    }
  }, [plansIds]);

  const deleteAction = () => {
    deletePlans({
      ids: plansIds,
    }).then(() => {
      onUpdate();
      setDeleteDialogOpen(false);
    });
  };

  if (window.innerWidth <= 768) {
    return (
      <>
        {!loading ? (
          <Screen.ScreenSlot
            width="full"
            height="fit"
            orientation="horizontal"
            spacing="sm"
            paddingX="none"
            paddingY="none"
          >
            <Button
              appearance="primary"
              icon={<Add20Regular />}
              className={styles.register}
              onClick={() => {
                setAction('include');
                setDrawerOpen(true);
              }}
            >
              Cadastrar Item
            </Button>
            <Button
              appearance="secondary"
              icon={<Edit20Regular />}
              disabled={isEditDisabled}
              onClick={() => {
                setAction('edit');
                setDrawerOpen(true);
              }}
            />
            <Button
              appearance="secondary"
              className={styles.delete}
              icon={<Delete20Regular />}
              onClick={() => setDeleteDialogOpen(true)}
              disabled={isDeleteDisabled}
            ></Button>
            <PlanDrawer
              isOpen={isDrawerOpen}
              onOpenChange={setDrawerOpen}
              onUpdate={onUpdate}
              planId={planId}
              action={action}
            />
          </Screen.ScreenSlot>
        ) : (
          <Skeleton className={skeletonStyles.root}>
            <SkeletonItem className={skeletonStyles.common} />
            <SkeletonItem className={skeletonStyles.iconButton} />
            <SkeletonItem className={skeletonStyles.iconButton} />
            <SkeletonItem className={skeletonStyles.iconButton} />
          </Skeleton>
        )}
      </>
    );
  }

  return (
    <>
      {!loading ? (
        <Screen.ScreenSlot
          width="full"
          height="fit"
          orientation="horizontal"
          spacing="sm"
          paddingX="none"
          paddingY="none"
        >
          <Button
            appearance="primary"
            icon={<Add20Regular />}
            className={styles.register}
            onClick={() => {
              setAction('include');
              setDrawerOpen(true);
            }}
          >
            Cadastrar Item
          </Button>
          <Button
            appearance="secondary"
            icon={<Edit20Regular />}
            disabled={isEditDisabled}
            onClick={() => {
              setAction('edit');
              setDrawerOpen(true);
            }}
          >
            Editar Selecionado
          </Button>
          <Button
            appearance="secondary"
            className={styles.delete}
            icon={<Delete20Regular />}
            disabled={isDeleteDisabled}
            onClick={() => setDeleteDialogOpen(true)}
          ></Button>
          <PlanDrawer
            isOpen={isDrawerOpen}
            onOpenChange={setDrawerOpen}
            onUpdate={onUpdate}
            planId={planId}
            action={action}
          />
          <ConfirmationDialog
            title="Você tem certeza dessa ação?"
            message="A exclusão do(s) Plano(s) é irreversível. Você tem certeza que deseja excluir?"
            onConfirm={deleteAction}
            onCancel={() => setDeleteDialogOpen(false)}
            open={isDeleteDialogOpen}
          />
        </Screen.ScreenSlot>
      ) : (
        <Skeleton className={skeletonStyles.root}>
          <SkeletonItem className={skeletonStyles.common} />
          <SkeletonItem className={skeletonStyles.common} />
          <SkeletonItem className={skeletonStyles.common} />
          <SkeletonItem className={skeletonStyles.iconButton} />
        </Skeleton>
      )}
    </>
  );
}
