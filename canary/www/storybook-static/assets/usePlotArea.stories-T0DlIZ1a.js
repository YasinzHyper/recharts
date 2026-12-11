import{R as t}from"./iframe-CdGwQrRE.js";import{x as a}from"./RechartsWrapper-CbZbt7bI.js";import{R as p}from"./zIndexSlice-Ca1ePqLw.js";import{C as n}from"./ComposedChart-BXnA1RYP.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-CZO-ekfI.js";import{X as l}from"./XAxis-C1ZucXuj.js";import{Y as h}from"./YAxis-Bd_ag9Xg.js";import{L as c}from"./Legend-BY-jru1r.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DTQdKM9G.js";import"./get-DkFe6FfX.js";import"./axisSelectors-BMhoa-G-.js";import"./redux-toolkit.esm-BJFe8B0f.js";import"./index-56blxIOh.js";import"./index-CnTp9eOO.js";import"./polarAxisSelectors-DDa8A7dB.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CEpOs3Tx.js";import"./index-gK-7xYbf.js";import"./renderedTicksSlice-B9cLPWoV.js";import"./index-CQ2GFVtx.js";import"./fillDefinitions-DQLM8TUe.js";import"./CartesianChart-BoR_ntpz.js";import"./chartDataContext-uMuyNSaP.js";import"./CategoricalChart-BnAbw-Xv.js";import"./getRadiusAndStrokeWidthFromDot-CW7RCxDE.js";import"./Layer-DAHRQ5jH.js";import"./Curve-2Q7J2WuF.js";import"./types-Cs868-hy.js";import"./step-Bfwt7zrO.js";import"./path-BBMZd4YL.js";import"./useAnimationId-SUcPX_E2.js";import"./dataEntryStyles-BNlTKdL7.js";import"./Label--0-Uvekt.js";import"./Text-VhmZZvN6.js";import"./ZIndexLayer-BjIU7D_g.js";import"./ActivePoints-BUq8P3J0.js";import"./Dot-BNfdT5U5.js";import"./activeStyles--n6g6ACz.js";import"./Symbols-Bq5ZvxIA.js";import"./symbol-CTomD_Jk.js";import"./ErrorBarContext-D0rQB5jO.js";import"./SetGraphicalItem-BuOHwwEq.js";import"./ActiveShapeUtils-C3rXnBEU.js";import"./useEffectiveDataKey-CTulIY5O.js";import"./CartesianAxis-JxDySBQt.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const ht={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},ct=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
  name: 'usePlotAreaExample',
  render: (args: Args) => {
    return <ResponsiveContainer width={args.width} height={args.height}>
        <ComposedChart data={pageData} margin={args.margin} style={args.style}>
          <Line dataKey="pv" />
          <XAxis dataKey="name" />
          <YAxis />
          <Legend />
        </ComposedChart>
      </ResponsiveContainer>;
  },
  args: {
    width: '100%',
    height: 400,
    margin: {
      top: 30,
      right: 170,
      bottom: 30,
      left: 120
    },
    style: {
      border: '1px solid #ccc'
    }
  }
}`,...(m=(i=e.parameters)==null?void 0:i.docs)==null?void 0:m.source}}};export{e as UsePlotArea,ct as __namedExportsOrder,ht as default};
