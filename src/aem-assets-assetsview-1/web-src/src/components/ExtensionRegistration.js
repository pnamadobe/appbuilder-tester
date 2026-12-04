/*
 * <license header>
 */

import React from 'react';
import { Text } from '@adobe/react-spectrum';
import { register } from '@adobe/uix-guest';
import { extensionId } from './Constants';

function ExtensionRegistration() {
  const init = async () => {
    const guestConnection = await register({
      id: extensionId,
      methods: {
        actionBar: {
          async getActions() {
            return [];
          },
          async getHiddenBuiltInActions() {
            return [];
          },
          async overrideBuiltInAction() {
            return false;
          },
        },
        quickActions: {
          async getHiddenBuiltInActions() {
            return [];
          },
          async overrideBuiltInAction() {
            return false;
          },
        },
        detailSidePanel: {
          getPanels() {
            return [
              {
                id: 'tester-side-panel',
                tooltip: 'App Builder Tester',
                icon: 'Extension',
                title: 'App Builder Side Rail',
                contentUrl: '/#panel-tester',
                reloadOnThemeChange: true,
              },
            ];
          },
          async getHiddenBuiltInPanels() {
            return [];
          },
          async overrideBuiltInPanel() {
            return null;
          },
        },
        headerMenu: {
          async getButtons() {
            return [
              {
                id: 'tester-button',
                icon: 'Beaker',
                label: 'TESTER',
                onClick: async () => {
                  guestConnection.host.modal.openDialog({
                    title: 'TESTER — Adobe App Builder Extensions',
                    contentUrl: '/#modal-tester',
                    type: 'modal',
                    size: 'M',
                    payload: {},
                  });
                },
              },
            ];
          },
          async getHiddenButtonIds() {
            return [];
          },
          async overrideButton() {
            return false;
          },
        },
      },
    });
  };
  init().catch(console.error);

  return <Text>IFrame for integration with Host (AEM Assets View)...</Text>;
}

export default ExtensionRegistration;
