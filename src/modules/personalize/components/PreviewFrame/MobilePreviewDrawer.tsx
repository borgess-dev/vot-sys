import * as React from 'react';
import {
    Drawer,
    DrawerHeader,
    DrawerHeaderTitle,
    DrawerBody,
    Button,
} from '@fluentui/react-components';
import { Dismiss24Regular } from '@fluentui/react-icons';
import type { MobilePreviewDrawerProps } from '../../types/PreviewFramePropTypes';

export const MobilePreviewDrawer: React.FC<MobilePreviewDrawerProps> = ({ isOpen, onClose, children }) => {
    return (
        <Drawer
            type="overlay"
            position="bottom"
            open={isOpen}
            onOpenChange={(_, { open }) => {
                if (!open) {
                    onClose();
                }
            }}
            style={{ height: '90vh' }}
        >
            <DrawerHeader>
                <DrawerHeaderTitle
                    action={
                        <Button
                            appearance="subtle"
                            aria-label="close"
                            icon={<Dismiss24Regular />}
                            onClick={onClose}
                        />
                    }
                >
                    Preview
                </DrawerHeaderTitle>
            </DrawerHeader>

            <DrawerBody className="flex flex-col items-center justify-center gap-4 p-4 w-full">
                {children}

                <div className="flex justify-center mt-2 ">
                    <Button
                        appearance="secondary"
                        shape="circular"
                        icon={<Dismiss24Regular />}
                        onClick={onClose}
                    >
                        Fechar Preview
                    </Button>
                </div>
            </DrawerBody>
        </Drawer>
    );
};