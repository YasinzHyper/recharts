import{R as t}from"./iframe-DL2MRCI4.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-DIYE4ZyH.js";import{R as l}from"./zIndexSlice-BC0fekDe.js";import{C as x}from"./ComposedChart-pj0MlniI.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-DyTI5Eyt.js";import{L as a}from"./Line-_g2hNtu3.js";import{X as c}from"./XAxis-CXstC-jj.js";import{T as g}from"./Tooltip-D3wDSvq_.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DenRjzVr.js";import"./get-DkFe6FfX.js";import"./Label-CSjOKUxK.js";import"./Text-CoNjQ-7Y.js";import"./ZIndexLayer-B0_8wlw-.js";import"./index-DTYzIdTr.js";import"./index-C4H958k-.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-wigjqNth.js";import"./redux-toolkit.esm-BxSfNcYK.js";import"./zoomAnimationRegistry-Go8dlmx2.js";import"./renderedTicksSlice-Cg0rNwzM.js";import"./index-CCDuVP8q.js";import"./index-DK2P2GBZ.js";import"./axisSelectors-Cf09jcmP.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-B_H1cWdF.js";import"./tags-1ets24TJ.js";import"./Layer-CAZvTeG2.js";import"./types-Bv57LQRv.js";import"./getTicks-BPpjzv1w.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./RechartsWrapper-C9WLwCQb.js";import"./index-DFRakvMR.js";import"./fillDefinitions-DIw-10sF.js";import"./CartesianChart-DBMdzCIq.js";import"./chartDataContext-j7BMbUVb.js";import"./CategoricalChart-BLkNCqs-.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-Du6sDaJ3.js";import"./Rectangle-Apc0UWGX.js";import"./useAnimationId-Bb3kcev8.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BBDGVX18.js";import"./tooltipContext-BK0XcYZm.js";import"./ErrorBarContext-v9mD_zaq.js";import"./activeRowSelectors-DybiouiB.js";import"./activeStyles-Bmm2OP29.js";import"./SetGraphicalItem-BBIy7E0H.js";import"./getZIndexFromUnknown-D_lzX5xw.js";import"./useEffectiveDataKey-reTbFy5Z.js";import"./Curve-BSYpLS0l.js";import"./step-Bl4JyX16.js";import"./path-BBMZd4YL.js";import"./ActivePoints-CfEZuAAg.js";import"./Dot-U6FpEsNp.js";import"./Symbols-BkafPX4U.js";import"./symbol-DICpaMLh.js";import"./useIsDotOffScreen-DOg6bxF1.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-Di6GxA5G.js";import"./Sector-BEBmG29F.js";const Lt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
