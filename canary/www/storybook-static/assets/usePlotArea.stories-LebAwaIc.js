import{R as t}from"./iframe-I8fkpKbX.js";import{E as a}from"./RechartsWrapper-BqWECgna.js";import{R as p}from"./zIndexSlice-C-u94gFA.js";import{C as n}from"./ComposedChart-CglqU132.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-CtWbfPYn.js";import{X as l}from"./XAxis-C6NimgqD.js";import{Y as h}from"./YAxis-CwQTXpeQ.js";import{L as c}from"./Legend-BpAX4txq.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DFH6f0Jr.js";import"./get-DkFe6FfX.js";import"./axisSelectors-3h8zR9uM.js";import"./redux-toolkit.esm-CRt0RZ5K.js";import"./index-B-Ny1F60.js";import"./index-CSbNbYFj.js";import"./viewport-DChY-Rls.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-j-JuDtsy.js";import"./index-D1ypz_oo.js";import"./renderedTicksSlice-Dot0AeXj.js";import"./index-Cv-19nUv.js";import"./fillDefinitions-CROM74Nk.js";import"./CartesianChart-DHqdbL2T.js";import"./chartDataContext-foiDHJTA.js";import"./CategoricalChart-Clklebdc.js";import"./once-Cymp7K-m.js";import"./Layer-DxBBfB8o.js";import"./Curve-CZaC2HXz.js";import"./types-Cwxdyzja.js";import"./step-Tq5iFdjP.js";import"./path-BBMZd4YL.js";import"./zoomAnimationRegistry-D72vEN3h.js";import"./useAnimationId-l3Ct9kSz.js";import"./dataEntryStyles-Bjvn2D2p.js";import"./Label-DUYWj7zP.js";import"./Text-C_l9wnSE.js";import"./ZIndexLayer-QJUCU9EB.js";import"./ActivePoints-XtVy_shv.js";import"./Dot-C_Ffnrp_.js";import"./Symbols-Ck3EJVz-.js";import"./symbol-B7Fxw8r7.js";import"./activeStyles-D2q3LgWD.js";import"./ErrorBarContext-BLjNS19o.js";import"./SetGraphicalItem-9imTIyJ8.js";import"./useIsDotOffScreen-CH2nWIZA.js";import"./ActiveShapeUtils-byrnuJYG.js";import"./useEffectiveDataKey-CwPOkJ1p.js";import"./CartesianAxis-BOhgx-3b.js";import"./tags-1ets24TJ.js";import"./getTicks-CIQjGywX.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const ut={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},At=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
}`,...(m=(i=e.parameters)==null?void 0:i.docs)==null?void 0:m.source}}};export{e as UsePlotArea,At as __namedExportsOrder,ut as default};
