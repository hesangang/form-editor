import React from 'react'
import { createRoot } from 'react-dom/client'

import {
  Designer,
  StudioPanel,
  CompositePanel,
  WorkspacePanel,
  ViewPanel,
  OutlineTreeWidget,
  HistoryWidget
} from '@designable/react'

import { createDesigner } from '@designable/core'

const engine = createDesigner()

const App = () => (
  <Designer engine={engine}>
    <StudioPanel>
      <CompositePanel>
        <CompositePanel.Item title="组件库">
          {/* 后续注册 Formily 组件 */}
        </CompositePanel.Item>
      </CompositePanel>

      <WorkspacePanel>
        <ViewPanel />
        <ViewPanel type="OUTLINE">
          <OutlineTreeWidget />
        </ViewPanel>
        <ViewPanel type="HISTORY">
          <HistoryWidget />
        </ViewPanel>
      </WorkspacePanel>

    </StudioPanel>
  </Designer>
)

createRoot(document.getElementById('root')!).render(<App />)
