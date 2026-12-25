import{R as t}from"./iframe-BIHmtA2N.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-Cbgo2Ajj.js";import{R as l}from"./zIndexSlice-C0ES_mdy.js";import{C as x}from"./ComposedChart-BGFgud_s.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-Cf2oLbgm.js";import{L as a}from"./Line-CUaRwU-M.js";import{X as c}from"./XAxis-CkbiAnCJ.js";import{T as g}from"./Tooltip-BRzTu2Fz.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BdpR2gqG.js";import"./get-DkFe6FfX.js";import"./Label-CUzYTQzY.js";import"./Text-Dt5x-5Cn.js";import"./ZIndexLayer-CALCtm4O.js";import"./index-D9hlA6ac.js";import"./index-NRiXMgD2.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DfOtQy29.js";import"./redux-toolkit.esm-CU4S6i35.js";import"./axisSelectors-DEMGcOml.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-BUNYTjmt.js";import"./tags-1ets24TJ.js";import"./Layer-BHn-6brr.js";import"./types-C2Obrqh6.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-EGoRxCl1.js";import"./index-6_O0MHX7.js";import"./index-C3hx7YeG.js";import"./RechartsWrapper-DHbSedXi.js";import"./index-DV2GD1_9.js";import"./fillDefinitions-CR5HiSbu.js";import"./CartesianChart-CJv9DQTv.js";import"./chartDataContext-ohQo2MIZ.js";import"./CategoricalChart-zMMIWHUe.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-DRCJciFj.js";import"./Rectangle-B4kXMmAI.js";import"./useAnimationId-DLrVHNib.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-C_2syBcX.js";import"./tooltipContext-D6J8pdd-.js";import"./ErrorBarContext-CPJZs7x0.js";import"./activeStyles-CD9JS1JT.js";import"./SetGraphicalItem-BHhrCcOn.js";import"./getZIndexFromUnknown-Bv1A3tSk.js";import"./useEffectiveDataKey-DqVRdfS8.js";import"./Curve-Bukf6Qov.js";import"./step-1QH01R3V.js";import"./path-BBMZd4YL.js";import"./ActivePoints-DXJSXmzk.js";import"./Dot-Va_eP3MM.js";import"./Symbols-BtAYe0LD.js";import"./symbol-CKudb6z9.js";import"./useIsDotOffScreen-Dxmq5QZS.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-3voSIByg.js";import"./Sector-BN2llZSa.js";const Kt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Mt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Mt as __namedExportsOrder,Kt as default};
