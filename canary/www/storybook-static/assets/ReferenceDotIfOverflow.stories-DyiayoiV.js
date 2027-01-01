import{R as e}from"./iframe-BKpZV1b2.js";import{R as m}from"./zIndexSlice-CEXkvKfL.js";import{C as p}from"./ComposedChart-D4xfl0Zf.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-CGDkHcp7.js";import{X as f}from"./XAxis-DTsglH2L.js";import{Y as l}from"./YAxis-BVz1zRyC.js";import{R as d}from"./ReferenceDot-BKU96SqH.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D8pZNPhK.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BAVbD7-m.js";import"./index-CU7UYjo3.js";import"./index-BjrGUgUe.js";import"./RechartsWrapper-CQfQd1iu.js";import"./axisSelectors-DOyrs0bx.js";import"./viewport-B0AxLgCL.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-CRj6LY-L.js";import"./index-9zLp1Hun.js";import"./renderedTicksSlice-KcxotAMG.js";import"./index-CkQZKZGE.js";import"./fillDefinitions-CN5h_Y6h.js";import"./CartesianChart-ByD1tsWp.js";import"./chartDataContext-CDeXGhJe.js";import"./CategoricalChart-cq_UaSs9.js";import"./getTicks-BFdZQeGx.js";import"./Text-D9Rz8TAz.js";import"./ZIndexLayer-vhZAA1wS.js";import"./CartesianAxis-BVkhwB-M.js";import"./tags-1ets24TJ.js";import"./Layer-Oj2fQvjr.js";import"./Label-BiCNcio4.js";import"./types-DfBAG7G0.js";import"./zoomAnimationRegistry-DjGp22l4.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Dot-Bf2HygXh.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:h,within:w}=__STORYBOOK_MODULE_TEST__,te={title:"Examples/cartesian/Reference Dot/If Overflow"},t={render:()=>e.createElement(m,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{ifOverflow:"extendDomain",x:"Page E",y:1700,r:100}))),play:async({canvasElement:a})=>{const{findByText:i}=w(a);h(await i("1800")).toBeInTheDocument()}},re=["IfOverflow"];var r,o,n;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
          <ReferenceDot ifOverflow="extendDomain" x="Page E" y={1700} r={100} />
        </ComposedChart>
      </ResponsiveContainer>;
  },
  play: async ({
    canvasElement
  }: {
    canvasElement: HTMLElement;
  }) => {
    const {
      findByText
    } = within(canvasElement);
    /**
     * assert that when ifOverflow="extendDomain" 1900 becomes the new domain y-max.
     * this test will fail when the user changes the ifOverflow arg, but it will give us confidence
     * that 'extendDomain' behavior remains the same.
     */
    expect(await findByText('1800')).toBeInTheDocument();
  }
}`,...(n=(o=t.parameters)==null?void 0:o.docs)==null?void 0:n.source}}};export{t as IfOverflow,re as __namedExportsOrder,te as default};
