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
          async getActions({ context, resourceSelection }) {
            // YOUR ACTION BAR ACTIONS CODE SHOULD BE HERE
            return [
              {
                'id': 'custom-action',
                'icon': 'Actions',
                'label': 'Custom Action',
                'onClick': async () => {
                  // openDialog: ({ title, contentUrl, type, size, payload }) => {},
                  guestConnection.host.modal.openDialog({
                    title: 'Custom Action',
                    contentUrl: '/#modal-custom-action',
                    type: 'modal',
                    size: 'M',
                    payload: { /* arbitrary payload */ }
                  });
                },
              },
            ];
          },
          async getHiddenBuiltInActions({ context, resourceSelection }) {
            return [];
          },
          async overrideBuiltInAction({ actionId, context, resourceSelection }) {
            // perform some custom tasks
            // override built-in action by return true;
            // return true;
            // or return false to continue with built-in action
            return false;
          },
        },
        quickActions: {
          async getHiddenBuiltInActions({ context, resource }) {
            return [];
          },
          async overrideBuiltInAction({ actionId, context, resource }) {
            // perform some custom tasks
            // override built-in action by return true;
            // return true;
            // or return false to continue with built-in action
            return false;
          },
        },
        detailSidePanel: {
          getPanels(resource) {
            // YOUR SIDE PANELS CODE SHOULD BE HERE
            return [
              {
                id: 'custom-panel',
                tooltip: 'Custom Panel',
                icon: 'Extension',
                title: 'Custom Panel',
                contentUrl: '/#custom-panel',
                reloadOnThemeChange: true,
              },
            ];
          },
          async getHiddenBuiltInPanels({ resource }) {
            return [];
          },
          async overrideBuiltInPanel({ panelId, resource }) {
            return null;
          },
        },
        headerMenu: {
          async getButtons({ context, resource }) {
            // YOUR HEADER MENU BUTTONS SHOULD BE RETURNED IN THE ARRAY
            return [
              {
                'id': 'custom-button',
                'icon': 'App',
                'label': 'Custom Button',
                'onClick': async () => {
                  guestConnection.host.modal.openDialog({
                    title: 'Custom Button',
                    contentUrl: '/#modal-custom-button',
                    type: 'modal',
                    size: 'M',
                    payload: { /* arbitrary payload */ }
                  });
                },
              },
            ];
          },
          async getHiddenButtonIds({ context, resource }) {
            return [];
          },
          async overrideButton({ buttonId, context, resource }) {
            // perform some custom tasks
            // return true to skip built-in handler; return false to use built-in handler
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
