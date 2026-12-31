import{R as e}from"./iframe-DL2MRCI4.js";import{R as i}from"./zIndexSlice-BC0fekDe.js";import{C as n}from"./ComposedChart-pj0MlniI.js";import{p}from"./Page-Cj8EiXz7.js";import{C as a}from"./CartesianGrid-DC_XUUn8.js";import{X as s}from"./XAxis-CXstC-jj.js";import{Y as c}from"./YAxis-DIYE4ZyH.js";import{L as d}from"./Line-_g2hNtu3.js";import{R as g}from"./ReferenceLine-DgD8v7ae.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DenRjzVr.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BxSfNcYK.js";import"./index-DTYzIdTr.js";import"./index-C4H958k-.js";import"./RechartsWrapper-C9WLwCQb.js";import"./axisSelectors-Cf09jcmP.js";import"./viewport-wigjqNth.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-CCDuVP8q.js";import"./index-DK2P2GBZ.js";import"./renderedTicksSlice-Cg0rNwzM.js";import"./index-DFRakvMR.js";import"./fillDefinitions-DIw-10sF.js";import"./CartesianChart-DBMdzCIq.js";import"./chartDataContext-j7BMbUVb.js";import"./CategoricalChart-BLkNCqs-.js";import"./getTicks-BPpjzv1w.js";import"./Text-CoNjQ-7Y.js";import"./ZIndexLayer-B0_8wlw-.js";import"./CartesianAxis-B_H1cWdF.js";import"./tags-1ets24TJ.js";import"./Layer-CAZvTeG2.js";import"./Label-CSjOKUxK.js";import"./types-Bv57LQRv.js";import"./zoomAnimationRegistry-Go8dlmx2.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./Curve-BSYpLS0l.js";import"./step-Bl4JyX16.js";import"./path-BBMZd4YL.js";import"./useAnimationId-Bb3kcev8.js";import"./dataEntryStyles-Du6sDaJ3.js";import"./ActivePoints-CfEZuAAg.js";import"./Dot-U6FpEsNp.js";import"./Symbols-BkafPX4U.js";import"./symbol-DICpaMLh.js";import"./activeStyles-Bmm2OP29.js";import"./ErrorBarContext-v9mD_zaq.js";import"./SetGraphicalItem-BBIy7E0H.js";import"./useIsDotOffScreen-DOg6bxF1.js";import"./ActiveShapeUtils-BBDGVX18.js";import"./useEffectiveDataKey-reTbFy5Z.js";import"./CartesianScaleHelper-C9Oze4oB.js";const he={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:p,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(a,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},le=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
  render: () => {
    return <ResponsiveContainer width="100%" height={500}>
        <ComposedChart data={pageData} margin={{
        top: 5,
        right: 30,
        left: 20,
        bottom: 5
      }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis type="number" />
          <Line dataKey="uv" />
          <ReferenceLine segment={[{
          x: 'Page A',
          y: 0
        }, {
          x: 'Page E',
          y: 1500
        }]} />
        </ComposedChart>
      </ResponsiveContainer>;
  }
}`,...(m=(o=t.parameters)==null?void 0:o.docs)==null?void 0:m.source}}};export{t as Segment,le as __namedExportsOrder,he as default};
