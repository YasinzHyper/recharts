import{R as e}from"./iframe-BKpZV1b2.js";import{R as i}from"./zIndexSlice-CEXkvKfL.js";import{C as n}from"./ComposedChart-D4xfl0Zf.js";import{p}from"./Page-Cj8EiXz7.js";import{C as a}from"./CartesianGrid-CGDkHcp7.js";import{X as s}from"./XAxis-DTsglH2L.js";import{Y as c}from"./YAxis-BVz1zRyC.js";import{L as d}from"./Line-xJEPSZJa.js";import{R as g}from"./ReferenceLine-B0FrdpLI.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D8pZNPhK.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BAVbD7-m.js";import"./index-CU7UYjo3.js";import"./index-BjrGUgUe.js";import"./RechartsWrapper-CQfQd1iu.js";import"./axisSelectors-DOyrs0bx.js";import"./viewport-B0AxLgCL.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-CRj6LY-L.js";import"./index-9zLp1Hun.js";import"./renderedTicksSlice-KcxotAMG.js";import"./index-CkQZKZGE.js";import"./fillDefinitions-CN5h_Y6h.js";import"./CartesianChart-ByD1tsWp.js";import"./chartDataContext-CDeXGhJe.js";import"./CategoricalChart-cq_UaSs9.js";import"./getTicks-BFdZQeGx.js";import"./Text-D9Rz8TAz.js";import"./ZIndexLayer-vhZAA1wS.js";import"./CartesianAxis-BVkhwB-M.js";import"./tags-1ets24TJ.js";import"./Layer-Oj2fQvjr.js";import"./Label-BiCNcio4.js";import"./types-DfBAG7G0.js";import"./zoomAnimationRegistry-DjGp22l4.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./Curve-0yjwFnBR.js";import"./step-C1qprHJH.js";import"./path-BBMZd4YL.js";import"./useAnimationId-DwyaBTCO.js";import"./dataEntryStyles-C7MBDpNx.js";import"./ActivePoints-BmZWp_OB.js";import"./Dot-Bf2HygXh.js";import"./Symbols-Bg4K23Ko.js";import"./symbol-BU9hquM7.js";import"./activeStyles-e-1sdDrt.js";import"./ErrorBarContext-D4dYgIXP.js";import"./SetGraphicalItem-DZNlVwqT.js";import"./useIsDotOffScreen-DycrXX_E.js";import"./ActiveShapeUtils-YrnqdDbT.js";import"./useEffectiveDataKey-B5FmdtuO.js";import"./CartesianScaleHelper-C9Oze4oB.js";const he={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:p,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(a,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},le=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
