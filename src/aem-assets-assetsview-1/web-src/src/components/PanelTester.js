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
  Well,
  defaultTheme,
} from '@adobe/react-spectrum';

import { extensionId } from './Constants';

const CAPABILITIES = [
  {
    title: 'Brand & Governance Checks',
    description:
      'Run automated compliance, accessibility, or brand-guideline audits on the currently open asset and surface actionable scores right beside the preview.',
  },
  {
    title: 'AI Enrichment & Smart Tagging',
    description:
      'Generate alt text, SEO descriptions, translations, or custom taxonomy tags using Adobe Firefly or external AI models and write results back to asset metadata.',
  },
  {
    title: 'External System Context',
    description:
      'Pull live data from PIM, ERP, rights-management (DRM), or Workfront records linked to the asset without forcing authors to switch tabs.',
  },
  {
    title: 'Channel Delivery & Insights',
    description:
      'Preview Dynamic Media renditions, copy delivery URLs, or display real-time engagement and campaign usage metrics for the asset.',
  },
  {
    title: 'Custom Workflows & Actions',
    description:
      'Trigger Adobe I/O Runtime serverless actions to kick off approvals, generate banner variations, or publish assets to downstream channels.',
  },
];

export default function PanelTester() {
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

  function displayToast() {
    if (guestConnection) {
      guestConnection.host.toast.display({
        variant: 'positive',
        message: 'App Builder Side Rail extension is connected!',
      });
    }
  }

  return (
    <Provider theme={defaultTheme} colorScheme={colorScheme} height="100vh">
      <View backgroundColor="gray-50" minHeight="100vh" padding="size-250">
        <Flex direction="column" gap="size-200">
          <Heading level={3} margin={0}>
            What You Can Build in a Side Rail
          </Heading>
          <Text>
            An Asset Detail View side rail extension opens directly alongside the asset
            preview, giving practitioners contextual tools and live insights tailored to the
            selected asset.
          </Text>
          <Divider size="S" />

          {CAPABILITIES.map((item) => (
            <Well key={item.title} margin={0}>
              <Flex direction="column" gap="size-75">
                <Heading level={4} margin={0}>
                  {item.title}
                </Heading>
                <Text>{item.description}</Text>
              </Flex>
            </Well>
          ))}

          <Flex justifyContent="start" marginTop="size-100">
            <ButtonGroup>
              <Button variant="primary" onPress={displayToast}>
                Test Host Toast
              </Button>
            </ButtonGroup>
          </Flex>
        </Flex>
      </View>
    </Provider>
  );
}
