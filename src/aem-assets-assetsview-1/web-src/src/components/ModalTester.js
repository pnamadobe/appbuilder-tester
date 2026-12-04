/*
 * <license header>
 */

import React, { useState, useEffect } from 'react';
import { attach } from '@adobe/uix-guest';
import {
  Button,
  ButtonGroup,
  Divider,
  Flex,
  Heading,
  Provider,
  Text,
  View,
  defaultTheme,
} from '@adobe/react-spectrum';

import { extensionId } from './Constants';

export default function ModalTester() {
  const [guestConnection, setGuestConnection] = useState();
  const [colorScheme, setColorScheme] = useState('light');

  useEffect(() => {
    (async () => {
      const connection = await attach({ id: extensionId });
      setGuestConnection(connection);

      const { colorScheme: hostScheme } = await connection.host.theme.getThemeInfo();
      setColorScheme(hostScheme);
    })();
  }, []);

  function closeDialog() {
    if (guestConnection) {
      guestConnection.host.modal.closeDialog();
    }
  }

  return (
    <Provider theme={defaultTheme} colorScheme={colorScheme}>
      <View padding="size-250">
        <Flex direction="column" gap="size-200">
          <Heading level={3} margin={0}>
            About Adobe App Builder Extensions
          </Heading>
          <Divider size="S" />
          <Text>
            Adobe App Builder UI Extensions let teams customize and extend Adobe Experience
            Manager Assets View out-of-process, without modifying core AEM code or slowing
            down cloud upgrades.
          </Text>
          <Text>
            Built with React Spectrum and hosted on Adobe I/O Runtime, extensions run securely
            in isolated contexts while communicating with AEM Assets View through the UI
            Extensibility SDK. You can add custom menu buttons, dialogs, action bar items, and
            asset detail side panels that feel completely native to the Experience Cloud UI.
          </Text>
          <Text>
            Because extensions can invoke serverless App Builder actions, they are ideal for
            connecting AEM Assets to external systems—such as PIMs, brand governance tools,
            AI services, or custom enterprise workflows—right where practitioners already work.
          </Text>
          <Flex justifyContent="end" marginTop="size-200">
            <ButtonGroup>
              <Button variant="cta" onPress={closeDialog}>
                Close
              </Button>
            </ButtonGroup>
          </Flex>
        </Flex>
      </View>
    </Provider>
  );
}
