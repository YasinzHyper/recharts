import{R as t}from"./iframe-pfFaXb-B.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-DKbrzCEP.js";import{R as l}from"./zIndexSlice-DxHOohK1.js";import{C as x}from"./ComposedChart-CYQfbOBM.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-y_ye9DPl.js";import{L as a}from"./Line-DOBgfnW8.js";import{X as c}from"./XAxis-D0SJFLWW.js";import{T as g}from"./Tooltip-B213JBeD.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BgOpIhv5.js";import"./get-DkFe6FfX.js";import"./Label-DfDQv7pG.js";import"./Text-DtY5sXKE.js";import"./ZIndexLayer-BaVMP4ph.js";import"./index-CEVetVr0.js";import"./index-Dr8FHHs0.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-CuoDSXvv.js";import"./redux-toolkit.esm-BEi6OsD4.js";import"./zoomAnimationRegistry-FL8YPPs4.js";import"./renderedTicksSlice-u7FP56AY.js";import"./index-S5gatU7K.js";import"./index-BRqYLPGB.js";import"./axisSelectors-D83uifTx.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-Cmwdv9Sx.js";import"./tags-1ets24TJ.js";import"./Layer-CGOAOsGv.js";import"./types-CHKj8se9.js";import"./getTicks-6EeLaPqc.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./RechartsWrapper-QaWXtzsD.js";import"./index-Bav568o1.js";import"./fillDefinitions-RPiL7b9u.js";import"./CartesianChart-Dk0sso9D.js";import"./chartDataContext-D7vns0CT.js";import"./CategoricalChart-C9rNT7HF.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-BIKPef7T.js";import"./Rectangle-BgF7OTQ0.js";import"./useAnimationId-CogPqYYD.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-Bg67g8DV.js";import"./tooltipContext-rIl44ncm.js";import"./ErrorBarContext-BEkclVsP.js";import"./activeRowSelectors-DdnLOQWx.js";import"./activeStyles-Df3JF5_x.js";import"./SetGraphicalItem-DBsa4NQr.js";import"./getZIndexFromUnknown-CEgC3FOG.js";import"./useEffectiveDataKey-9fKqGhTa.js";import"./Curve-D5dQVvUi.js";import"./step-DWLU6zK8.js";import"./path-BBMZd4YL.js";import"./ActivePoints-7Qj3rg06.js";import"./Dot-Dj1eHJxj.js";import"./Symbols-BZf35w02.js";import"./symbol-DRlp77aa.js";import"./useIsDotOffScreen-B3sJngzs.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-cdrEhEL7.js";import"./Sector-BJhIabTM.js";const Lt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Tt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
  render: (args: Args) => {
    return <article style={{
      display: 'flex',
      flexDirection: 'column'
    }}>
        <div style={{
        width: '100%'
      }}>
          <ResponsiveContainer width="100%" height={500}>
            <ComposedChart data={pageData}>
              <Bar dataKey="pv" fill="red" yAxisId="right" />
              <Bar dataKey="uv" fill="red" yAxisId="right-mirror" />
              <Line dataKey="amt" fill="green" yAxisId="left" />
              <Line dataKey="amt" fill="green" yAxisId="left-mirror" />

              <XAxis padding={{
              left: 50,
              right: 50
            }} dataKey="name" scale="band" />
              <YAxis {...args} yAxisId="left" orientation="left" domain={['dataMin-20', 'dataMax']} />
              <YAxis {...args} yAxisId="left-mirror" orientation="left" mirror tickCount={8} />
              <YAxis {...args} yAxisId="right" orientation="right" domain={['dataMin-20', 'dataMax']} />
              <YAxis {...args} yAxisId="right-mirror" orientation="right" mirror tickCount={20} />

              <Tooltip />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
        <h4>
          {\`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element\`}
        </h4>
      </article>;
  },
  args: getStoryArgsFromArgsTypesObject(YAxisArgs)
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Tt as __namedExportsOrder,Lt as default};
