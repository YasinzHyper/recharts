import{R as t}from"./iframe-I8fkpKbX.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-CwQTXpeQ.js";import{R as l}from"./zIndexSlice-C-u94gFA.js";import{C as x}from"./ComposedChart-CglqU132.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-CEnaPjN9.js";import{L as a}from"./Line-CtWbfPYn.js";import{X as c}from"./XAxis-C6NimgqD.js";import{T as g}from"./Tooltip-Bzd-VzoP.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DFH6f0Jr.js";import"./get-DkFe6FfX.js";import"./Label-DUYWj7zP.js";import"./Text-C_l9wnSE.js";import"./ZIndexLayer-QJUCU9EB.js";import"./index-B-Ny1F60.js";import"./index-CSbNbYFj.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-DChY-Rls.js";import"./redux-toolkit.esm-CRt0RZ5K.js";import"./zoomAnimationRegistry-D72vEN3h.js";import"./renderedTicksSlice-Dot0AeXj.js";import"./index-j-JuDtsy.js";import"./index-D1ypz_oo.js";import"./axisSelectors-3h8zR9uM.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-BOhgx-3b.js";import"./tags-1ets24TJ.js";import"./Layer-DxBBfB8o.js";import"./types-Cwxdyzja.js";import"./getTicks-CIQjGywX.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./RechartsWrapper-BqWECgna.js";import"./index-Cv-19nUv.js";import"./fillDefinitions-CROM74Nk.js";import"./CartesianChart-DHqdbL2T.js";import"./chartDataContext-foiDHJTA.js";import"./CategoricalChart-Clklebdc.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-Bjvn2D2p.js";import"./Rectangle-vbTNFSJH.js";import"./useAnimationId-l3Ct9kSz.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-byrnuJYG.js";import"./tooltipContext-ORQO-U-Z.js";import"./ErrorBarContext-BLjNS19o.js";import"./activeRowSelectors-BbUsj42t.js";import"./activeStyles-D2q3LgWD.js";import"./SetGraphicalItem-9imTIyJ8.js";import"./getZIndexFromUnknown-CB3qI3z0.js";import"./useEffectiveDataKey-CwPOkJ1p.js";import"./combineBarPosition-BUAvNC2m.js";import"./Curve-CZaC2HXz.js";import"./step-Tq5iFdjP.js";import"./path-BBMZd4YL.js";import"./ActivePoints-XtVy_shv.js";import"./Dot-C_Ffnrp_.js";import"./Symbols-Ck3EJVz-.js";import"./symbol-B7Fxw8r7.js";import"./useIsDotOffScreen-CH2nWIZA.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-DrpVf9Jt.js";import"./Sector-Cl5Vl3we.js";const Tt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Wt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Wt as __namedExportsOrder,Tt as default};
