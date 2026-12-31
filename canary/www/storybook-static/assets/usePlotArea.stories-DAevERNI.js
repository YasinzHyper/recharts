import{R as t}from"./iframe-DL2MRCI4.js";import{E as a}from"./RechartsWrapper-C9WLwCQb.js";import{R as p}from"./zIndexSlice-BC0fekDe.js";import{C as n}from"./ComposedChart-pj0MlniI.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-_g2hNtu3.js";import{X as l}from"./XAxis-CXstC-jj.js";import{Y as h}from"./YAxis-DIYE4ZyH.js";import{L as c}from"./Legend-6uJ86clI.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DenRjzVr.js";import"./get-DkFe6FfX.js";import"./axisSelectors-Cf09jcmP.js";import"./redux-toolkit.esm-BxSfNcYK.js";import"./index-DTYzIdTr.js";import"./index-C4H958k-.js";import"./viewport-wigjqNth.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-CCDuVP8q.js";import"./index-DK2P2GBZ.js";import"./renderedTicksSlice-Cg0rNwzM.js";import"./index-DFRakvMR.js";import"./fillDefinitions-DIw-10sF.js";import"./CartesianChart-DBMdzCIq.js";import"./chartDataContext-j7BMbUVb.js";import"./CategoricalChart-BLkNCqs-.js";import"./once-Cymp7K-m.js";import"./Layer-CAZvTeG2.js";import"./Curve-BSYpLS0l.js";import"./types-Bv57LQRv.js";import"./step-Bl4JyX16.js";import"./path-BBMZd4YL.js";import"./zoomAnimationRegistry-Go8dlmx2.js";import"./useAnimationId-Bb3kcev8.js";import"./dataEntryStyles-Du6sDaJ3.js";import"./Label-CSjOKUxK.js";import"./Text-CoNjQ-7Y.js";import"./ZIndexLayer-B0_8wlw-.js";import"./ActivePoints-CfEZuAAg.js";import"./Dot-U6FpEsNp.js";import"./Symbols-BkafPX4U.js";import"./symbol-DICpaMLh.js";import"./activeStyles-Bmm2OP29.js";import"./ErrorBarContext-v9mD_zaq.js";import"./SetGraphicalItem-BBIy7E0H.js";import"./useIsDotOffScreen-DOg6bxF1.js";import"./ActiveShapeUtils-BBDGVX18.js";import"./useEffectiveDataKey-reTbFy5Z.js";import"./CartesianAxis-B_H1cWdF.js";import"./tags-1ets24TJ.js";import"./getTicks-BPpjzv1w.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const ut={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},At=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
