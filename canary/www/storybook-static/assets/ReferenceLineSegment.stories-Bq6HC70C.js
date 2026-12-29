import{R as e}from"./iframe-CjJvU47v.js";import{R as i}from"./zIndexSlice-2xiPimMt.js";import{C as n}from"./ComposedChart-DJWyFNH6.js";import{p}from"./Page-Cj8EiXz7.js";import{C as a}from"./CartesianGrid-TIme5nFD.js";import{X as s}from"./XAxis-DWRlHZ97.js";import{Y as c}from"./YAxis-B0ocN2TH.js";import{L as d}from"./Line-IuXsXSof.js";import{R as g}from"./ReferenceLine-BDC6ta-Q.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BkfJrHUf.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-OsGFyRNn.js";import"./index-Df8t_Isu.js";import"./index-BM1Kdwhg.js";import"./RechartsWrapper-ChXKQFoS.js";import"./axisSelectors-Cp__Wzs4.js";import"./viewport-Detbr-sy.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-CEMSnDC_.js";import"./index-Dwlk1Iiz.js";import"./renderedTicksSlice-BsrMKgb5.js";import"./index-BgUqIq5B.js";import"./fillDefinitions-FcKfBuCs.js";import"./CartesianChart-DCvOmsGn.js";import"./chartDataContext-ijZG1aSu.js";import"./CategoricalChart-CtWD8LDk.js";import"./getTicks-CPkAROQ1.js";import"./Text-DbBydsH3.js";import"./ZIndexLayer-B_j6ouwU.js";import"./CartesianAxis-DFDXhxxZ.js";import"./tags-1ets24TJ.js";import"./Layer-CESv7OIc.js";import"./Label-COFh-XYn.js";import"./types-CPm3eBXZ.js";import"./zoomAnimationRegistry-vDOc2be2.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./Curve-CoxOw1fg.js";import"./step-CABr1Ukq.js";import"./path-BBMZd4YL.js";import"./useAnimationId-D7yx4k1v.js";import"./dataEntryStyles-C3K48y4f.js";import"./ActivePoints-C5HS_qBX.js";import"./Dot-CJPYZA_J.js";import"./Symbols-D6kI3ebu.js";import"./symbol-BzPK1OVM.js";import"./activeStyles-HFcTHuUE.js";import"./ErrorBarContext-E5N_CyOS.js";import"./SetGraphicalItem-C2toU33M.js";import"./useIsDotOffScreen-CIK7ipsJ.js";import"./ActiveShapeUtils-DBnPyaNk.js";import"./useEffectiveDataKey-D60xzewK.js";import"./CartesianScaleHelper-C9Oze4oB.js";const he={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:p,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(a,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},le=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
