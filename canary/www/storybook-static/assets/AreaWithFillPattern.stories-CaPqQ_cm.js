import{R as t}from"./iframe-CdGwQrRE.js";import{R as p}from"./zIndexSlice-Ca1ePqLw.js";import{C as m}from"./ComposedChart-BXnA1RYP.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-F2oyy4RL.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DTQdKM9G.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BJFe8B0f.js";import"./index-56blxIOh.js";import"./index-CnTp9eOO.js";import"./RechartsWrapper-CbZbt7bI.js";import"./axisSelectors-BMhoa-G-.js";import"./polarAxisSelectors-DDa8A7dB.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CEpOs3Tx.js";import"./index-gK-7xYbf.js";import"./renderedTicksSlice-B9cLPWoV.js";import"./index-CQ2GFVtx.js";import"./fillDefinitions-DQLM8TUe.js";import"./CartesianChart-BoR_ntpz.js";import"./chartDataContext-uMuyNSaP.js";import"./CategoricalChart-BnAbw-Xv.js";import"./getRadiusAndStrokeWidthFromDot-CW7RCxDE.js";import"./Layer-DAHRQ5jH.js";import"./dataEntryStyles-BNlTKdL7.js";import"./Label--0-Uvekt.js";import"./Text-VhmZZvN6.js";import"./ZIndexLayer-BjIU7D_g.js";import"./ActivePoints-BUq8P3J0.js";import"./Dot-BNfdT5U5.js";import"./types-Cs868-hy.js";import"./activeStyles--n6g6ACz.js";import"./useAnimationId-SUcPX_E2.js";import"./Symbols-Bq5ZvxIA.js";import"./symbol-CTomD_Jk.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-BuOHwwEq.js";import"./ActiveShapeUtils-C3rXnBEU.js";import"./Curve-2Q7J2WuF.js";import"./step-Bfwt7zrO.js";import"./useEffectiveDataKey-CTulIY5O.js";const tt={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},et=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
  render: () => {
    return <ResponsiveContainer width="100%" height={surfaceHeight}>
        <ComposedChart width={surfaceWidth} height={surfaceHeight} margin={{
        top: 20,
        right: 20,
        bottom: 20,
        left: 20
      }} data={coordinateWithValueData}>
          <defs>
            <pattern id="left" width="12" height="4" patternUnits="userSpaceOnUse">
              <rect width="4" height="4" fill="#8884d8" />
            </pattern>
            <pattern id="right" width="8" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <rect width="4" height="4" fill="#82ca9d" />
            </pattern>
          </defs>
          <Area type="monotone" dataKey="x" stroke="#8884d8" fillOpacity={1} fill="url(#left)" />
          <Area type="monotone" dataKey="y" stroke="#82ca9d" fillOpacity={1} fill="url(#right)" />
        </ComposedChart>
      </ResponsiveContainer>;
  }
}`,...(n=(a=e.parameters)==null?void 0:a.docs)==null?void 0:n.source}}};export{e as FillPattern,et as __namedExportsOrder,tt as default};
