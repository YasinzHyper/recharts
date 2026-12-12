import{R as e}from"./iframe-CcEePqSu.js";import{R as m}from"./zIndexSlice-C_VyNKnN.js";import{C as s}from"./ComposedChart-CL8erpEq.js";import{p}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-5veKluJo.js";import{X as f}from"./XAxis-rRwyNQ8k.js";import{Y as l}from"./YAxis-CRh5SOhM.js";import{R as d}from"./ReferenceDot-s3KIavFA.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-COkVuhRE.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-B2RNezjQ.js";import"./index-AuIt7XIe.js";import"./index-Ba1c99Yz.js";import"./RechartsWrapper-C2szdA75.js";import"./axisSelectors-WKPhvu9q.js";import"./polarAxisSelectors-jJ0ntdA2.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-sXFhK9tK.js";import"./index-CNpne7Tv.js";import"./renderedTicksSlice-VcgoBlkJ.js";import"./index-COuUats9.js";import"./fillDefinitions-BWz_jbDo.js";import"./CartesianChart-Dmso4iTL.js";import"./chartDataContext-D8I0Tk-b.js";import"./CategoricalChart-BQ-hdDnw.js";import"./CartesianAxis-CX90X9l2.js";import"./tags-1ets24TJ.js";import"./Layer-BigZplfN.js";import"./Text-BjZ7LmdH.js";import"./ZIndexLayer-G45q-AMU.js";import"./Label-BZlam6tx.js";import"./types-CgWUSjcX.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Dot-DOSUnbT6.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:h,within:w}=__STORYBOOK_MODULE_TEST__,$={title:"Examples/cartesian/Reference Dot/If Overflow"},t={render:()=>e.createElement(m,{width:"100%",height:500},e.createElement(s,{data:p,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{ifOverflow:"extendDomain",x:"Page E",y:1700,r:100}))),play:async({canvasElement:a})=>{const{findByText:i}=w(a);h(await i("1800")).toBeInTheDocument()}},ee=["IfOverflow"];var r,n,o;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
}`,...(o=(n=t.parameters)==null?void 0:n.docs)==null?void 0:o.source}}};export{t as IfOverflow,ee as __namedExportsOrder,$ as default};
