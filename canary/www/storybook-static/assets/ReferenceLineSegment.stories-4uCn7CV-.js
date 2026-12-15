import{R as e}from"./iframe-DRbvObjB.js";import{R as i}from"./zIndexSlice-bDOJXPhk.js";import{C as n}from"./ComposedChart-BK5JbViA.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-H0WgpQFq.js";import{X as s}from"./XAxis-Bq-j4WF8.js";import{Y as c}from"./YAxis-BCS8br5I.js";import{L as d}from"./Line-BYkH4kGm.js";import{R as g}from"./ReferenceLine-BEo4m9r5.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Chna9_Ox.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-C27g7jfy.js";import"./index-Bdd3edru.js";import"./index-Dcwx0_sO.js";import"./RechartsWrapper-D_WTvBvc.js";import"./axisSelectors-VEbOygWu.js";import"./polarAxisSelectors-BBDj6Gpt.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BUSY07Ws.js";import"./index-BKCDDqAu.js";import"./renderedTicksSlice-BJqvgGwh.js";import"./index-uvXw_Xuf.js";import"./fillDefinitions-Qz96PyY4.js";import"./CartesianChart-DFj3LCcH.js";import"./chartDataContext-BF-nZlVC.js";import"./CategoricalChart-Dfg-wQEe.js";import"./CartesianAxis-CUMi7C7H.js";import"./tags-1ets24TJ.js";import"./Layer-C3_kgvWW.js";import"./Text-C5dgdG6d.js";import"./ZIndexLayer-BqqV4vDi.js";import"./Label-DQF_cG0r.js";import"./types-BO7fdMdQ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getRadiusAndStrokeWidthFromDot-CL3sN8y6.js";import"./Curve-BVoNJ7Nr.js";import"./step-Qxa060Cg.js";import"./path-BBMZd4YL.js";import"./useAnimationId-DF-puSff.js";import"./dataEntryStyles-B3sL185S.js";import"./ActivePoints-DF_95eHk.js";import"./Dot-BjYerd2u.js";import"./activeStyles-8fVRN6Tj.js";import"./Symbols-C3JLVYcN.js";import"./symbol-DeKa6oE6.js";import"./ErrorBarContext-w2HCYuyZ.js";import"./SetGraphicalItem-PaTb8B2Y.js";import"./ActiveShapeUtils-C7sUCC_L.js";import"./useEffectiveDataKey-BCpG2ZkJ.js";import"./CartesianScaleHelper-C9Oze4oB.js";const de={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},ge=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
