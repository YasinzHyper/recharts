import{R as e}from"./iframe-I8fkpKbX.js";import{R as i}from"./zIndexSlice-C-u94gFA.js";import{C as n}from"./ComposedChart-CglqU132.js";import{p}from"./Page-Cj8EiXz7.js";import{C as a}from"./CartesianGrid-Cv2zx2uk.js";import{X as s}from"./XAxis-C6NimgqD.js";import{Y as c}from"./YAxis-CwQTXpeQ.js";import{L as d}from"./Line-CtWbfPYn.js";import{R as g}from"./ReferenceLine-CJwYN73C.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DFH6f0Jr.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-CRt0RZ5K.js";import"./index-B-Ny1F60.js";import"./index-CSbNbYFj.js";import"./RechartsWrapper-BqWECgna.js";import"./axisSelectors-3h8zR9uM.js";import"./viewport-DChY-Rls.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-j-JuDtsy.js";import"./index-D1ypz_oo.js";import"./renderedTicksSlice-Dot0AeXj.js";import"./index-Cv-19nUv.js";import"./fillDefinitions-CROM74Nk.js";import"./CartesianChart-DHqdbL2T.js";import"./chartDataContext-foiDHJTA.js";import"./CategoricalChart-Clklebdc.js";import"./getTicks-CIQjGywX.js";import"./Text-C_l9wnSE.js";import"./ZIndexLayer-QJUCU9EB.js";import"./CartesianAxis-BOhgx-3b.js";import"./tags-1ets24TJ.js";import"./Layer-DxBBfB8o.js";import"./Label-DUYWj7zP.js";import"./types-Cwxdyzja.js";import"./zoomAnimationRegistry-D72vEN3h.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./Curve-CZaC2HXz.js";import"./step-Tq5iFdjP.js";import"./path-BBMZd4YL.js";import"./useAnimationId-l3Ct9kSz.js";import"./dataEntryStyles-Bjvn2D2p.js";import"./ActivePoints-XtVy_shv.js";import"./Dot-C_Ffnrp_.js";import"./Symbols-Ck3EJVz-.js";import"./symbol-B7Fxw8r7.js";import"./activeStyles-D2q3LgWD.js";import"./ErrorBarContext-BLjNS19o.js";import"./SetGraphicalItem-9imTIyJ8.js";import"./useIsDotOffScreen-CH2nWIZA.js";import"./ActiveShapeUtils-byrnuJYG.js";import"./useEffectiveDataKey-CwPOkJ1p.js";import"./CartesianScaleHelper-C9Oze4oB.js";const he={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:p,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(a,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},le=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
