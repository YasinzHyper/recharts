import{R as e}from"./iframe-C1M3DCUp.js";import{R as i}from"./zIndexSlice-Dh3qJ-Fy.js";import{C as n}from"./ComposedChart-CqYj5W7J.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-CpJjYU_D.js";import{X as s}from"./XAxis-W7UEM7nQ.js";import{Y as c}from"./YAxis-BvM30EjV.js";import{L as d}from"./Line-BRYh1pxk.js";import{R as g}from"./ReferenceLine-BvRHIdeE.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CXhOJQBw.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-Gw4ZY02_.js";import"./index-DunHibtu.js";import"./index-DPzEfhsu.js";import"./RechartsWrapper-Br3nbNVu.js";import"./axisSelectors-DciNnxXW.js";import"./polarAxisSelectors-CB7tIuhW.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CrD9Lev1.js";import"./index-DuahfwJu.js";import"./renderedTicksSlice-B09cDpLa.js";import"./index-BUHiDChN.js";import"./fillDefinitions-Dwu1s7bA.js";import"./CartesianChart-VpbZ_LA7.js";import"./chartDataContext-yA50ly0e.js";import"./CategoricalChart-DRY0Mivt.js";import"./CartesianAxis-FUcYPZdL.js";import"./tags-1ets24TJ.js";import"./Layer-CeM8ROam.js";import"./Text-DP6bUmoK.js";import"./ZIndexLayer-DgXcg1Os.js";import"./Label-Cw43wTuR.js";import"./types-CSjZeOj5.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./useIsDotOffScreen-D2Otvpf1.js";import"./dataEntryStyles-D_8upPt9.js";import"./Curve-Fofv6efD.js";import"./step-fUubwOZ-.js";import"./path-BBMZd4YL.js";import"./useAnimationId-DdDyYYJA.js";import"./ActivePoints-CSXDq_u7.js";import"./Dot-xQENrO1S.js";import"./Symbols-CjO4mD6q.js";import"./symbol-1N9ooxLi.js";import"./activeStyles-Du5Wpy77.js";import"./ErrorBarContext-WUrL8CCH.js";import"./SetGraphicalItem-C_8I7qwQ.js";import"./ActiveShapeUtils-BJHqEmR9.js";import"./useEffectiveDataKey-CGESXvj9.js";import"./CartesianScaleHelper-C9Oze4oB.js";const de={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},ge=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
