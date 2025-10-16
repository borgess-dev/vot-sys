import { useState } from 'react';
import { TabList, Tab } from '@fluentui/react-components';
import { ViewDesktopMobile24Regular, ViewDesktop24Regular } from '@fluentui/react-icons';
import { PreviewFrameStyles } from '../../styles/PreviewFrame/previewFramesStyles';
import type { PreviewFramePropTypes } from '../../types/PreviewFramePropTypes';

export default function PreviewFrame({ children }: PreviewFramePropTypes) {
  const styles = PreviewFrameStyles();
  const [viewMode, setViewMode] = useState<string>('mobile');

  return (
    <div className={styles.frameContainer}>
      <TabList
        selectedValue={viewMode}
        onTabSelect={(_, data) => setViewMode(data.value as string)}
      >
        <Tab value="mobile" icon={<ViewDesktopMobile24Regular />}>Dispositivo Móvel</Tab>
        <Tab value="desktop" icon={<ViewDesktop24Regular />}>Monitor</Tab>
      </TabList>

      <div className={styles.previewWrapper}>
        {viewMode === 'mobile' ? (
          <div key="mobile" className={styles.mobileChassis}>
            <div className={styles.mobileScreen}>{children}</div>
          </div>
        ) : (
          <div key="desktop" className={styles.desktopWrapper}>
            <div className={styles.desktopScreen}>{children}</div>
            <div className={styles.standNeck} />
            <div className={styles.standBase} />
          </div>
        )}
      </div>
    </div>
  );
}