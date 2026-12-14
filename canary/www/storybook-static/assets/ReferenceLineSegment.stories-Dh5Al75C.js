import{R as e}from"./iframe-CvDmBHyS.js";import{R as i}from"./zIndexSlice-CUQROCRO.js";import{C as n}from"./ComposedChart-CV5rhHnj.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-7qF4hcIQ.js";import{X as s}from"./XAxis-Be10NOs0.js";import{Y as c}from"./YAxis-CaOcjhbR.js";import{L as d}from"./Line-CrjYdmC8.js";import{R as g}from"./ReferenceLine-DqHkPdHd.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BZU_H6nw.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-CSCY67eT.js";import"./index-C_t_BTcw.js";import"./index-CS1G-Mim.js";import"./RechartsWrapper-Co3BMENt.js";import"./axisSelectors-i7XtUELk.js";import"./polarAxisSelectors-iAKJ6Is9.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CHIvkbRl.js";import"./index-DnnjE1PB.js";import"./renderedTicksSlice-CcwGndCc.js";import"./index-A8xoMj0s.js";import"./fillDefinitions-DuViDaRq.js";import"./CartesianChart-D_BuogQQ.js";import"./chartDataContext-B4D4Ld85.js";import"./CategoricalChart-CBNkZzAa.js";import"./CartesianAxis-DuEiJkeh.js";import"./tags-1ets24TJ.js";import"./Layer-DxSk2YT6.js";import"./Text-tDz0iMYQ.js";import"./ZIndexLayer-Ce56ItSB.js";import"./Label-Bp-jcNo6.js";import"./types-eIKn5izM.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getRadiusAndStrokeWidthFromDot-CKnnTX00.js";import"./Curve-C106cOHf.js";import"./step-mE0IP6Pw.js";import"./path-BBMZd4YL.js";import"./useAnimationId-DEVIVhdk.js";import"./dataEntryStyles-D9x6SlPw.js";import"./ActivePoints-BDAXoe29.js";import"./Dot-pZpd5YtL.js";import"./activeStyles-Cam-BC7k.js";import"./Symbols-Dop2ST4v.js";import"./symbol-C0QGCuyQ.js";import"./ErrorBarContext-CZy7sNHo.js";import"./SetGraphicalItem-_jlYFZ8S.js";import"./ActiveShapeUtils-DnFiyyLO.js";import"./useEffectiveDataKey-DeIzS53J.js";import"./CartesianScaleHelper-C9Oze4oB.js";const de={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},ge=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
}`,...(m=(o=t.parameters)==null?void 0:o.docs)==null?void 0:m.source}}};export{t as Segment,ge as __namedExportsOrder,de as default};
