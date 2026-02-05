import 'antd/dist/antd.less'
import React, { useMemo } from 'react'

import {
  Designer,
  Workspace,
  WorkspacePanel,
  ViewportPanel,
  ViewPanel,
  ComponentTreeWidget,
  OutlineTreeWidget,
  DesignerToolsWidget,
  ViewToolsWidget,
} from '@designable/react'

import { createDesigner } from '@designable/core'

// Formily 正确拆包
import { Field } from '@formily/react'
import { Form, Input, Select } from '@formily/antd'

const App: React.FC = () => {
  const engine = useMemo(
    () =>
      createDesigner({
        rootComponentName: 'Form',
      }),
    []
  )

  return (
    <Designer engine={engine}>
      <div style={{ display: 'flex', height: '100vh' }}>
        {/* 左侧：大纲树（0.3.2 唯一稳定侧栏） */}
        <div style={{ width: 260, borderRight: '1px solid #eee' }}>
          <OutlineTreeWidget />
        </div>

        {/* 中间：设计区 */}
        <div style={{ flex: 1 }}>
          <Workspace id="form">
            <WorkspacePanel>
              {/* 工具栏 */}
              <div style={{ borderBottom: '1px solid #eee' }}>
                <DesignerToolsWidget />
                <ViewToolsWidget use={['DESIGNABLE']} />
              </div>

              {/* 画布 */}
              <ViewportPanel>
                <ViewPanel type="DESIGNABLE">
                  {() => (
                    <ComponentTreeWidget
                      components={{
                        Form,
                        Field,
                        Input,
                        Select,
                      }}
                    />
                  )}
                </ViewPanel>
              </ViewportPanel>
            </WorkspacePanel>
          </Workspace>
        </div>
      </div>
    </Designer>
  )
}

export default App
