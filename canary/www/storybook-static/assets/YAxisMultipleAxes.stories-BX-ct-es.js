import{R as t}from"./iframe-CdGwQrRE.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-Bd_ag9Xg.js";import{R as l}from"./zIndexSlice-Ca1ePqLw.js";import{C as x}from"./ComposedChart-BXnA1RYP.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-DXKBG133.js";import{L as a}from"./Line-CZO-ekfI.js";import{X as c}from"./XAxis-C1ZucXuj.js";import{T as g}from"./Tooltip-Bq_1pKC9.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DTQdKM9G.js";import"./get-DkFe6FfX.js";import"./Label--0-Uvekt.js";import"./Text-VhmZZvN6.js";import"./ZIndexLayer-BjIU7D_g.js";import"./index-56blxIOh.js";import"./index-CnTp9eOO.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DDa8A7dB.js";import"./redux-toolkit.esm-BJFe8B0f.js";import"./axisSelectors-BMhoa-G-.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-JxDySBQt.js";import"./tags-1ets24TJ.js";import"./Layer-DAHRQ5jH.js";import"./types-Cs868-hy.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-B9cLPWoV.js";import"./index-CEpOs3Tx.js";import"./index-gK-7xYbf.js";import"./RechartsWrapper-CbZbt7bI.js";import"./index-CQ2GFVtx.js";import"./fillDefinitions-DQLM8TUe.js";import"./CartesianChart-BoR_ntpz.js";import"./chartDataContext-uMuyNSaP.js";import"./CategoricalChart-BnAbw-Xv.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-BNlTKdL7.js";import"./Rectangle-QOXHYj-S.js";import"./useAnimationId-SUcPX_E2.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-C3rXnBEU.js";import"./tooltipContext-CTjR-46T.js";import"./ErrorBarContext-D0rQB5jO.js";import"./activeStyles--n6g6ACz.js";import"./SetGraphicalItem-BuOHwwEq.js";import"./getZIndexFromUnknown-Ck2qAAGC.js";import"./useEffectiveDataKey-CTulIY5O.js";import"./getRadiusAndStrokeWidthFromDot-CW7RCxDE.js";import"./Curve-2Q7J2WuF.js";import"./step-Bfwt7zrO.js";import"./path-BBMZd4YL.js";import"./ActivePoints-BUq8P3J0.js";import"./Dot-BNfdT5U5.js";import"./Symbols-Bq5ZvxIA.js";import"./symbol-CTomD_Jk.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-BRt_wtj2.js";import"./Sector-BryoxC4O.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Kt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Kt as __namedExportsOrder,vt as default};
